import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import sessionmaker

from app.database import create_db_engine, get_db
from app.main import app
from app.seed import seed_database


@pytest.fixture()
def client(tmp_path):
    db_file = tmp_path / "test_smartdash.db"
    test_engine = create_db_engine(f"sqlite:///{db_file}")
    TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=test_engine)

    with TestingSessionLocal() as db:
        seed_database(db, reset=True)

    def override_get_db():
        db = TestingSessionLocal()
        try:
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as tc:
        yield tc
    app.dependency_overrides.clear()


def _login(client: TestClient, email: str) -> str:
    res = client.post("/api/v1/auth/login", json={"email": email, "password": "demo"})
    assert res.status_code == 200
    return res.json()["token"]


def test_health_and_auth_flow(client: TestClient):
    assert client.get("/health").json() == {"status": "ok"}

    users = client.get("/api/v1/auth/demo-users").json()
    assert len(users) == 5

    bad = client.post("/api/v1/auth/login", json={"email": "maya.lin@aether.retail", "password": "wrong"})
    assert bad.status_code == 401

    assert client.get("/api/v1/auth/me").status_code == 401

    token = _login(client, "maya.lin@aether.retail")
    me = client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert me.status_code == 200
    assert me.json()["role"] == "executive"

    assert client.post("/api/v1/auth/logout", headers={"Authorization": f"Bearer {token}"}).status_code == 200
    assert client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"}).status_code == 401


def test_role_based_global_configs_and_page_templates(client: TestClient):
    ceo_token = _login(client, "maya.lin@aether.retail")
    us_token = _login(client, "elena.rostova@aether.retail")
    nyc_token = _login(client, "claire.vance@aether.retail")

    ceo_cfg = client.get("/api/v1/global-elements", headers={"Authorization": f"Bearer {ceo_token}"}).json()
    assert ceo_cfg["ai-chat"]["enabled"] is True
    assert ceo_cfg["ai-chat"]["name"] == "Ana"
    assert ceo_cfg["scopeOptions"]["canSelectCountry"] is True
    assert len(ceo_cfg["scopeOptions"]["countries"]) == 4
    assert len(ceo_cfg["scopeOptions"]["stores"]) == 16

    us_cfg = client.get("/api/v1/global-elements", headers={"Authorization": f"Bearer {us_token}"}).json()
    assert us_cfg["scopeOptions"]["canSelectCountry"] is False
    assert us_cfg["scopeOptions"]["canSelectStore"] is True
    assert len(us_cfg["scopeOptions"]["stores"]) == 4

    nyc_cfg = client.get("/api/v1/global-elements", headers={"Authorization": f"Bearer {nyc_token}"}).json()
    assert nyc_cfg["scopeOptions"]["canSelectCountry"] is False
    assert nyc_cfg["scopeOptions"]["canSelectStore"] is False
    assert nyc_cfg["header"]["start"] == "nav-store-home"

    # Store manager gets store-overview template; country manager gets country-store-table
    store_page = client.get("/api/v1/pages/store-overview", headers={"Authorization": f"Bearer {nyc_token}"}).json()
    assert store_page["id"] == "page-store-overview"

    country_page = client.get("/api/v1/pages/executive-overview", headers={"Authorization": f"Bearer {us_token}"}).json()
    assert "country-store-table" in country_page["components"]

    assert client.get("/api/v1/pages/does-not-exist", headers={"Authorization": f"Bearer {ceo_token}"}).status_code == 404


def test_timeline_scaling_and_rbac_isolation(client: TestClient):
    ceo_token = _login(client, "maya.lin@aether.retail")
    nyc_token = _login(client, "claire.vance@aether.retail")
    de_token = _login(client, "marcus.weber@aether.retail")

    # CEO 7D vs 6M revenue must grow significantly
    res_7d = client.post(
        "/api/v1/retail/executive",
        headers={"Authorization": f"Bearer {ceo_token}"},
        json={"dateRange": "7D", "components": [{"componentId": "exec-summary-strip", "templateId": "multi-metric", "fieldNames": ["grossRevenue"]}]},
    ).json()
    res_6m = client.post(
        "/api/v1/retail/executive",
        headers={"Authorization": f"Bearer {ceo_token}"},
        json={"dateRange": "6M", "components": [{"componentId": "exec-summary-strip", "templateId": "multi-metric", "fieldNames": ["grossRevenue"]}]},
    ).json()
    assert res_6m["exec-summary-strip"]["grossRevenue"]["amount"] > res_7d["exec-summary-strip"]["grossRevenue"]["amount"] * 10

    # Store manager attempting to spoof JP storeId still gets clamped to us-nyc-soho
    nyc_res = client.post(
        "/api/v1/retail/stores",
        headers={"Authorization": f"Bearer {nyc_token}"},
        json={
            "dateRange": "30D",
            "countryCode": "JP",
            "storeId": "jp-tok-shibuya",
            "components": [{"componentId": "store-scatter", "templateId": "scatter-chart", "fieldNames": ["scatter"]}],
        },
    ).json()
    points = nyc_res["store-scatter"]["scatter"]["points"]
    assert len(points) == 1
    assert points[0]["label"] == "NYC SoHo Flagship"

    # Germany Country Manager attempting to spoof US storeId gets clamped to DE stores
    de_res = client.post(
        "/api/v1/retail/executive",
        headers={"Authorization": f"Bearer {de_token}"},
        json={
            "dateRange": "30D",
            "countryCode": "US",
            "storeId": "us-nyc-soho",
            "components": [{"componentId": "country-store-table", "templateId": "data-table", "fieldNames": ["countryStoresTable"]}],
        },
    ).json()
    store_names = {r["store"] for r in de_res["country-store-table"]["countryStoresTable"]["rows"]}
    assert "Berlin Mitte" in store_names
    assert "NYC SoHo Flagship" not in store_names


def test_ecommerce_and_warehouse_batched_endpoints(client: TestClient):
    ceo_token = _login(client, "maya.lin@aether.retail")
    headers = {"Authorization": f"Bearer {ceo_token}"}

    ecom = client.post(
        "/api/v1/retail/ecommerce",
        headers=headers,
        json={
            "dateRange": "30D",
            "countryCode": "US",
            "components": [
                {"componentId": "ecom-funnel", "templateId": "funnel", "fieldNames": ["funnel"]},
                {"componentId": "ecom-referrers", "templateId": "ranked-breakdown", "fieldNames": ["referrers"]},
                {"componentId": "ecom-channel-bars", "templateId": "bar-chart", "fieldNames": ["channelBars"]},
                {"componentId": "ecom-cohort-retention", "templateId": "heatmap", "fieldNames": ["retention"]},
            ],
        },
    )
    assert ecom.status_code == 200
    assert len(ecom.json()["ecom-funnel"]["funnel"]["steps"]) == 5

    wh = client.post(
        "/api/v1/retail/warehouse",
        headers=headers,
        json={
            "dateRange": "90D",
            "components": [
                {"componentId": "wh-fulfillment-sla", "templateId": "progress-goal", "fieldNames": ["sla", "note"]},
                {"componentId": "wh-region-bars", "templateId": "bar-chart", "fieldNames": ["regionShipments"]},
                {"componentId": "wh-sku-table", "templateId": "data-table", "fieldNames": ["skuTable"]},
                {"componentId": "wh-activity", "templateId": "activity-feed", "fieldNames": ["events"]},
                {"componentId": "wh-ai-insight", "templateId": "insight-callout", "fieldNames": ["insight"]},
            ],
        },
    )
    assert wh.status_code == 200
    assert len(wh.json()["wh-region-bars"]["regionShipments"]["data"]) == 4


def test_globe_stores_rbac_and_metrics(client: TestClient):
    ceo_token = _login(client, "maya.lin@aether.retail")
    de_token = _login(client, "marcus.weber@aether.retail")
    nyc_token = _login(client, "claire.vance@aether.retail")

    ceo_res = client.get("/api/v1/retail/globe-stores?dateRange=30D", headers={"Authorization": f"Bearer {ceo_token}"})
    assert ceo_res.status_code == 200
    ceo_stores = ceo_res.json()["stores"]
    assert len(ceo_stores) == 16
    assert len(ceo_stores[0]["topMetrics"]) == 3
    assert ceo_stores[0]["lat"] != 0 and ceo_stores[0]["lng"] != 0

    de_res = client.get("/api/v1/retail/globe-stores?dateRange=7D", headers={"Authorization": f"Bearer {de_token}"})
    assert de_res.status_code == 200
    de_stores = de_res.json()["stores"]
    assert len(de_stores) == 4
    assert all(s["countryCode"] == "DE" for s in de_stores)

    nyc_res = client.get("/api/v1/retail/globe-stores?dateRange=30D", headers={"Authorization": f"Bearer {nyc_token}"})
    assert nyc_res.status_code == 200
    nyc_stores = nyc_res.json()["stores"]
    assert len(nyc_stores) == 1
    assert nyc_stores[0]["id"] == "us-nyc-soho"
