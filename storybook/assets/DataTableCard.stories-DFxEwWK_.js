import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-C_m1nA5R.js";import{n as o,t as s}from"./DataTableCard-Did_hGOv.js";var c,l,u,d,f;function p(){return(p=e((()=>{t(),i(),o(),c=n(),r(),{expect:l}=__STORYBOOK_MODULE_TEST__,u=a.meta({component:s,parameters:{layout:`padded`},decorators:[e=>(0,c.jsx)(`div`,{className:`mx-auto max-w-3xl`,children:(0,c.jsx)(e,{})})]}),d=u.story({args:{title:`Top Customer Accounts`,subtitle:`Click column headers to sort by MRR or seats`,badge:`Billing`,isCollapsible:!0,fields:[{name:`accountsTable`,type:`table`,value:{columns:[{key:`account`,label:`Account`,sortable:!0},{key:`plan`,label:`Plan`},{key:`seats`,label:`Seats`,align:`right`,sortable:!0},{key:`mrr`,label:`MRR ($)`,align:`right`,sortable:!0},{key:`status`,label:`Health`,align:`right`}],rows:[{id:`1`,account:`Acme Global`,plan:`Enterprise`,seats:240,mrr:14400,status:{label:`Healthy`,tone:`positive`}},{id:`2`,account:`Northstar Labs`,plan:`Enterprise`,seats:120,mrr:7200,status:{label:`At Risk`,tone:`warning`}},{id:`3`,account:`Vanguard AI`,plan:`Pro`,seats:48,mrr:1920,status:{label:`Healthy`,tone:`positive`}},{id:`4`,account:`Cobalt Systems`,plan:`Pro`,seats:32,mrr:1280,status:{label:`Past Due`,tone:`negative`}}]}}]},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:/seats/i});await t.click(n),await l(e.getByText(`Acme Global`)).toBeInTheDocument()}}),f=[`RecentEnterpriseInvoices`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Top Customer Accounts',
    subtitle: 'Click column headers to sort by MRR or seats',
    badge: 'Billing',
    isCollapsible: true,
    fields: [
      {
        name: 'accountsTable',
        type: 'table',
        value: {
          columns: [
            { key: 'account', label: 'Account', sortable: true },
            { key: 'plan', label: 'Plan' },
            { key: 'seats', label: 'Seats', align: 'right', sortable: true },
            { key: 'mrr', label: 'MRR ($)', align: 'right', sortable: true },
            { key: 'status', label: 'Health', align: 'right' },
          ],
          rows: [
            {
              id: '1',
              account: 'Acme Global',
              plan: 'Enterprise',
              seats: 240,
              mrr: 14400,
              status: { label: 'Healthy', tone: 'positive' },
            },
            {
              id: '2',
              account: 'Northstar Labs',
              plan: 'Enterprise',
              seats: 120,
              mrr: 7200,
              status: { label: 'At Risk', tone: 'warning' },
            },
            {
              id: '3',
              account: 'Vanguard AI',
              plan: 'Pro',
              seats: 48,
              mrr: 1920,
              status: { label: 'Healthy', tone: 'positive' },
            },
            {
              id: '4',
              account: 'Cobalt Systems',
              plan: 'Pro',
              seats: 32,
              mrr: 1280,
              status: { label: 'Past Due', tone: 'negative' },
            },
          ],
        },
      },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    const seatsHeader = canvas.getByRole('button', { name: /seats/i });
    await userEvent.click(seatsHeader);
    await expect(canvas.getByText('Acme Global')).toBeInTheDocument();
  },
})`,...d.input.parameters?.docs?.source}}}})))()}p();export{d as RecentEnterpriseInvoices,f as __namedExportsOrder};