import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,U as n,n as r,r as i}from"./iframe-DgX3CRxv.js";import{a,c as o,i as s,n as c,s as l,t as u}from"./BaseCard-B-VFXTs7.js";import{n as d,t as f}from"./MiniSparkline-CATszkZ_.js";var p,m;function h(){return(h=e((()=>{n(),l(),c(),d(),p=t(),m=e=>{let t=a(e.fields,`ranked-list`);if(!t)return(0,p.jsx)(u,{...e,fields:[]});let{items:n,valueHeader:r}=t.value;return(0,p.jsx)(u,{...e,children:(0,p.jsxs)(`div`,{className:`divide-y divide-[var(--sd-border)]`,style:o(t.styles),children:[r&&(0,p.jsxs)(`div`,{className:`flex items-center justify-between pb-2 text-[11px] font-medium uppercase tracking-wider text-[var(--sd-text-muted)]`,children:[(0,p.jsx)(`span`,{children:`Item`}),(0,p.jsx)(`span`,{children:r})]}),n.map(e=>{let t=e.tone??`neutral`,n=s[t],r=t===`positive`?`var(--sd-positive)`:t===`negative`?`var(--sd-negative)`:`var(--sd-accent)`;return(0,p.jsxs)(`div`,{className:`flex items-center justify-between gap-3 py-2.5 first:pt-1 last:pb-0`,children:[(0,p.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,p.jsx)(`p`,{className:`truncate text-sm font-medium text-[var(--sd-text-primary)]`,children:e.label}),e.sublabel&&(0,p.jsx)(`p`,{className:`truncate text-xs text-[var(--sd-text-muted)]`,children:e.sublabel})]}),(0,p.jsx)(`div`,{className:`w-20 shrink-0 sm:w-24`,children:(0,p.jsx)(f,{points:e.points,color:r,showArea:!1,height:28})}),(0,p.jsxs)(`div`,{className:`shrink-0 text-right tabular-nums`,children:[(0,p.jsx)(`p`,{className:`text-sm font-semibold text-[var(--sd-text-primary)]`,children:e.value}),e.delta&&(0,p.jsx)(`p`,{className:`text-[11px] font-medium ${n.text}`,children:e.delta})]})]},e.id)})]})})},m.__docgenInfo={description:``,methods:[],displayName:`SparklineListCard`,props:{id:{required:!1,tsType:{name:`string`},description:``},title:{required:!0,tsType:{name:`string`},description:``},subtitle:{required:!1,tsType:{name:`string`},description:``},badge:{required:!1,tsType:{name:`string`},description:``},isCollapsible:{required:!0,tsType:{name:`boolean`},description:``},defaultCollapsed:{required:!1,tsType:{name:`boolean`},description:``},isLoading:{required:!1,tsType:{name:`boolean`},description:``},error:{required:!1,tsType:{name:`string`},description:``},emptyMessage:{required:!1,tsType:{name:`string`},description:``},styles:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ [cssProperty: string]: string }`,signature:{properties:[{key:{name:`string`},value:{name:`string`,required:!0}}]}},description:``},fields:{required:!0,tsType:{name:`Array`,elements:[{name:`ICardField`}],raw:`TField[]`},description:``}}}})))()}var g,_,v,y;function b(){return(b=e((()=>{r(),h(),g=t(),_=i.meta({component:m,parameters:{layout:`padded`},decorators:[e=>(0,g.jsx)(`div`,{className:`mx-auto max-w-lg`,children:(0,g.jsx)(e,{})})]}),v=_.story({args:{title:`Top API Endpoints`,subtitle:`Requests per minute & 24h trend`,badge:`Edge`,isCollapsible:!0,fields:[{name:`endpoints`,type:`ranked-list`,value:{valueHeader:`Req / min`,items:[{id:`1`,label:`POST /v1/events/ingest`,sublabel:`99.98% 2xx`,value:`14,280`,delta:`+18.4%`,tone:`positive`,points:[{label:`1`,value:95},{label:`2`,value:102},{label:`3`,value:118},{label:`4`,value:124},{label:`5`,value:142}]},{id:`2`,label:`GET /v1/dashboards/query`,sublabel:`99.92% 2xx`,value:`8,410`,delta:`+6.1%`,tone:`positive`,points:[{label:`1`,value:78},{label:`2`,value:79},{label:`3`,value:81},{label:`4`,value:83},{label:`5`,value:84}]},{id:`3`,label:`POST /v1/auth/token`,sublabel:`98.40% 2xx`,value:`3,190`,delta:`-4.2%`,tone:`negative`,points:[{label:`1`,value:38},{label:`2`,value:36},{label:`3`,value:35},{label:`4`,value:33},{label:`5`,value:31}]},{id:`4`,label:`GET /v1/exports/csv`,sublabel:`99.70% 2xx`,value:`920`,delta:`+1.2%`,tone:`neutral`,points:[{label:`1`,value:90},{label:`2`,value:92},{label:`3`,value:91},{label:`4`,value:93},{label:`5`,value:92}]}]}}]}}),y=[`TopApiEndpoints`],v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Top API Endpoints',
    subtitle: 'Requests per minute & 24h trend',
    badge: 'Edge',
    isCollapsible: true,
    fields: [
      {
        name: 'endpoints',
        type: 'ranked-list',
        value: {
          valueHeader: 'Req / min',
          items: [
            {
              id: '1',
              label: 'POST /v1/events/ingest',
              sublabel: '99.98% 2xx',
              value: '14,280',
              delta: '+18.4%',
              tone: 'positive',
              points: [
                { label: '1', value: 95 },
                { label: '2', value: 102 },
                { label: '3', value: 118 },
                { label: '4', value: 124 },
                { label: '5', value: 142 },
              ],
            },
            {
              id: '2',
              label: 'GET /v1/dashboards/query',
              sublabel: '99.92% 2xx',
              value: '8,410',
              delta: '+6.1%',
              tone: 'positive',
              points: [
                { label: '1', value: 78 },
                { label: '2', value: 79 },
                { label: '3', value: 81 },
                { label: '4', value: 83 },
                { label: '5', value: 84 },
              ],
            },
            {
              id: '3',
              label: 'POST /v1/auth/token',
              sublabel: '98.40% 2xx',
              value: '3,190',
              delta: '-4.2%',
              tone: 'negative',
              points: [
                { label: '1', value: 38 },
                { label: '2', value: 36 },
                { label: '3', value: 35 },
                { label: '4', value: 33 },
                { label: '5', value: 31 },
              ],
            },
            {
              id: '4',
              label: 'GET /v1/exports/csv',
              sublabel: '99.70% 2xx',
              value: '920',
              delta: '+1.2%',
              tone: 'neutral',
              points: [
                { label: '1', value: 90 },
                { label: '2', value: 92 },
                { label: '3', value: 91 },
                { label: '4', value: 93 },
                { label: '5', value: 92 },
              ],
            },
          ],
        },
      },
    ],
  },
})`,...v.input.parameters?.docs?.source}}}})))()}b();export{v as TopApiEndpoints,y as __namedExportsOrder};