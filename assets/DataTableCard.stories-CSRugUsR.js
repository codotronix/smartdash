import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{E as n,G as r,U as i,W as a,n as o,r as s}from"./iframe-DgX3CRxv.js";import{a as c,c as l,i as u,l as d,n as f,s as p,t as m,u as h}from"./BaseCard-B-VFXTs7.js";var g,_;function v(){return(v=t((()=>{h(),g={name:`arrow-down`,size:24,node:[[`path`,{d:`M12 5v14`,key:`s699le`}],[`path`,{d:`m19 12-7 7-7-7`,key:`1idqje`}]]},g.node,_=d(g)})))()}var y,b;function x(){return(x=t((()=>{h(),y={name:`arrow-up-down`,size:24,node:[[`path`,{d:`m21 16-4 4-4-4`,key:`f6ql7i`}],[`path`,{d:`M17 20V4`,key:`1ejh1v`}],[`path`,{d:`m3 8 4-4 4 4`,key:`11wl7u`}],[`path`,{d:`M7 4v16`,key:`1glfcx`}]]},y.node,b=d(y)})))()}var S,C;function w(){return(w=t((()=>{h(),S={name:`arrow-up`,size:24,node:[[`path`,{d:`m5 12 7-7 7 7`,key:`hav0vg`}],[`path`,{d:`M12 19V5`,key:`x0mq9r`}]]},S.node,C=d(S)})))()}function T(e){return typeof e==`object`&&e?e.label:e}var E,D,O;function k(){return(k=t((()=>{E=e(i(),1),v(),w(),x(),p(),f(),D=n(),O=e=>{let t=c(e.fields,`table`),[n,r]=(0,E.useState)(null),[i,a]=(0,E.useState)(`desc`),o=(0,E.useMemo)(()=>{if(!t)return[];let{rows:e,maxRows:r}=t.value,a=[...e];return n&&a.sort((e,t)=>{let r=T(e[n]),a=T(t[n]);return typeof r==`number`&&typeof a==`number`?i===`asc`?r-a:a-r:i===`asc`?String(r).localeCompare(String(a)):String(a).localeCompare(String(r))}),r?a.slice(0,r):a},[t,n,i]);if(!t)return(0,D.jsx)(m,{...e,fields:[]});let{columns:s}=t.value,d=e=>{n===e?a(e=>e===`asc`?`desc`:`asc`):(r(e),a(`desc`))};return(0,D.jsx)(m,{...e,children:(0,D.jsx)(`div`,{className:`overflow-x-auto`,style:l(t.styles),children:(0,D.jsxs)(`table`,{className:`w-full border-collapse text-left text-xs`,children:[(0,D.jsx)(`thead`,{children:(0,D.jsx)(`tr`,{className:`border-b border-[var(--sd-border)] text-[var(--sd-text-muted)]`,children:s.map(e=>{let t=e.align===`right`?`text-right`:e.align===`center`?`text-center`:`text-left`,r=n===e.key;return(0,D.jsx)(`th`,{className:`py-2 pr-3 font-medium last:pr-0 ${t}`,children:e.sortable?(0,D.jsxs)(`button`,{type:`button`,onClick:()=>d(e.key),className:`inline-flex items-center gap-1 hover:text-[var(--sd-text-primary)]`,children:[e.label,r?i===`asc`?(0,D.jsx)(C,{className:`h-3 w-3`}):(0,D.jsx)(_,{className:`h-3 w-3`}):(0,D.jsx)(b,{className:`h-3 w-3 opacity-50`})]}):e.label},e.key)})})}),(0,D.jsx)(`tbody`,{className:`divide-y divide-[var(--sd-border)]`,children:o.map(e=>(0,D.jsx)(`tr`,{className:`transition-colors hover:bg-[var(--sd-bg-hover)]`,children:s.map(t=>{let n=e[t.key],r=t.align===`right`?`text-right tabular-nums`:t.align===`center`?`text-center`:`text-left`;if(typeof n==`object`&&n){let e=u[n.tone];return(0,D.jsx)(`td`,{className:`py-2.5 pr-3 last:pr-0 ${r}`,children:(0,D.jsxs)(`span`,{className:`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-medium ${e.bg} ${e.text}`,children:[(0,D.jsx)(`span`,{className:`h-1.5 w-1.5 rounded-full ${e.dot}`}),n.label]})},t.key)}return(0,D.jsx)(`td`,{className:`py-2.5 pr-3 text-[var(--sd-text-primary)] last:pr-0 ${r}`,children:n},t.key)})},e.id))})]})})})},O.__docgenInfo={description:``,methods:[],displayName:`DataTableCard`,props:{id:{required:!1,tsType:{name:`string`},description:``},title:{required:!0,tsType:{name:`string`},description:``},subtitle:{required:!1,tsType:{name:`string`},description:``},badge:{required:!1,tsType:{name:`string`},description:``},isCollapsible:{required:!0,tsType:{name:`boolean`},description:``},defaultCollapsed:{required:!1,tsType:{name:`boolean`},description:``},isLoading:{required:!1,tsType:{name:`boolean`},description:``},error:{required:!1,tsType:{name:`string`},description:``},emptyMessage:{required:!1,tsType:{name:`string`},description:``},styles:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ [cssProperty: string]: string }`,signature:{properties:[{key:{name:`string`},value:{name:`string`,required:!0}}]}},description:``},fields:{required:!0,tsType:{name:`Array`,elements:[{name:`ICardField`}],raw:`TField[]`},description:``}}}})))()}var A,j,M,N,P;function F(){return(F=t((()=>{a(),o(),k(),A=n(),r(),{expect:j}=__STORYBOOK_MODULE_TEST__,M=s.meta({component:O,parameters:{layout:`padded`},decorators:[e=>(0,A.jsx)(`div`,{className:`mx-auto max-w-3xl`,children:(0,A.jsx)(e,{})})]}),N=M.story({args:{title:`Top Customer Accounts`,subtitle:`Click column headers to sort by MRR or seats`,badge:`Billing`,isCollapsible:!0,fields:[{name:`accountsTable`,type:`table`,value:{columns:[{key:`account`,label:`Account`,sortable:!0},{key:`plan`,label:`Plan`},{key:`seats`,label:`Seats`,align:`right`,sortable:!0},{key:`mrr`,label:`MRR ($)`,align:`right`,sortable:!0},{key:`status`,label:`Health`,align:`right`}],rows:[{id:`1`,account:`Acme Global`,plan:`Enterprise`,seats:240,mrr:14400,status:{label:`Healthy`,tone:`positive`}},{id:`2`,account:`Northstar Labs`,plan:`Enterprise`,seats:120,mrr:7200,status:{label:`At Risk`,tone:`warning`}},{id:`3`,account:`Vanguard AI`,plan:`Pro`,seats:48,mrr:1920,status:{label:`Healthy`,tone:`positive`}},{id:`4`,account:`Cobalt Systems`,plan:`Pro`,seats:32,mrr:1280,status:{label:`Past Due`,tone:`negative`}}]}}]},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:/seats/i});await t.click(n),await j(e.getByText(`Acme Global`)).toBeInTheDocument()}}),P=[`RecentEnterpriseInvoices`],N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...N.input.parameters?.docs?.source}}}})))()}F();export{N as RecentEnterpriseInvoices,P as __namedExportsOrder};