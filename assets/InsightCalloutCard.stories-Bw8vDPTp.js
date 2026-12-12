import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,U as r,W as i,n as a,r as o}from"./iframe-DgX3CRxv.js";import{a as s,c,i as l,l as u,n as d,s as f,t as p,u as m}from"./BaseCard-B-VFXTs7.js";var h,g;function _(){return(_=e((()=>{m(),h={name:`circle-check`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m16 9-5.5 5.5L8 12`,key:`xofnsj`}]],aliases:[`check-circle-2`]},h.node,g=u(h)})))()}var v,y;function b(){return(b=e((()=>{m(),v={name:`circle-x`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m15 9-6 6`,key:`1uzhvr`}],[`path`,{d:`m9 9 6 6`,key:`z0biqf`}]],aliases:[`x-circle`]},v.node,y=u(v)})))()}var x,S;function C(){return(C=e((()=>{m(),x={name:`info`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 16v-4`,key:`1dtifu`}],[`path`,{d:`M12 8h.01`,key:`e9boi3`}]]},x.node,S=u(x)})))()}var w,T;function E(){return(E=e((()=>{m(),w={name:`sparkles`,size:24,node:[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,key:`1s2grr`}],[`path`,{d:`M20 2v4`,key:`1rf3ol`}],[`path`,{d:`M22 4h-4`,key:`gwowj6`}],[`circle`,{cx:`4`,cy:`20`,r:`2`,key:`6kqj1y`}]],aliases:[`stars`]},w.node,T=u(w)})))()}var D,O;function k(){return(k=e((()=>{m(),D={name:`triangle-exclamation-point`,size:24,node:[[`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,key:`wmoenq`}],[`path`,{d:`M12 9v4`,key:`juzpu7`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`alert-triangle`,`triangle-alert`]},D.node,O=u(D)})))()}var A,j,M;function N(){return(N=e((()=>{r(),k(),_(),C(),E(),b(),f(),d(),A=t(),j={positive:{tone:`positive`,Icon:g},info:{tone:`info`,Icon:S},warning:{tone:`warning`,Icon:O},critical:{tone:`negative`,Icon:y}},M=({onAction:e,...t})=>{let n=s(t.fields,`insight`);if(!n)return(0,A.jsx)(p,{...t,fields:[]});let{severity:r,headline:i,description:a,metricImpact:o,actionLabel:u}=n.value,{tone:d,Icon:f}=j[r],m=l[d];return(0,A.jsx)(p,{...t,children:(0,A.jsx)(`div`,{className:`rounded-lg border border-[var(--sd-border)] p-3.5 ${m.bg}`,style:c(n.styles),children:(0,A.jsxs)(`div`,{className:`flex items-start gap-3`,children:[(0,A.jsx)(f,{className:`mt-0.5 h-5 w-5 shrink-0 ${m.text}`}),(0,A.jsxs)(`div`,{className:`min-w-0 flex-1 space-y-1.5`,children:[(0,A.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,A.jsx)(`h4`,{className:`text-sm font-semibold text-[var(--sd-text-primary)]`,children:i}),o&&(0,A.jsxs)(`span`,{className:`inline-flex items-center gap-1 rounded-md bg-[var(--sd-bg-card)] px-2 py-0.5 text-[11px] font-semibold tabular-nums ${m.text}`,children:[(0,A.jsx)(T,{className:`h-3 w-3`}),o]})]}),(0,A.jsx)(`p`,{className:`text-xs leading-relaxed text-[var(--sd-text-secondary)]`,children:a}),u&&(0,A.jsx)(`div`,{className:`pt-1`,children:(0,A.jsx)(`button`,{type:`button`,onClick:e,className:`inline-flex items-center rounded-md border border-[var(--sd-border-strong)] bg-[var(--sd-bg-card)] px-2.5 py-1 text-xs font-medium text-[var(--sd-text-primary)] transition-colors hover:bg-[var(--sd-bg-hover)]`,children:u})})]})]})})})},M.__docgenInfo={description:``,methods:[],displayName:`InsightCalloutCard`,props:{id:{required:!1,tsType:{name:`string`},description:``},title:{required:!0,tsType:{name:`string`},description:``},subtitle:{required:!1,tsType:{name:`string`},description:``},badge:{required:!1,tsType:{name:`string`},description:``},isCollapsible:{required:!0,tsType:{name:`boolean`},description:``},defaultCollapsed:{required:!1,tsType:{name:`boolean`},description:``},isLoading:{required:!1,tsType:{name:`boolean`},description:``},error:{required:!1,tsType:{name:`string`},description:``},emptyMessage:{required:!1,tsType:{name:`string`},description:``},styles:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ [cssProperty: string]: string }`,signature:{properties:[{key:{name:`string`},value:{name:`string`,required:!0}}]}},description:``},fields:{required:!0,tsType:{name:`Array`,elements:[{name:`ICardField`}],raw:`TField[]`},description:``},onAction:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})))()}var P,F,I,L,R,z,B;function V(){return(V=e((()=>{i(),a(),N(),P=t(),n(),{expect:F,fn:I}=__STORYBOOK_MODULE_TEST__,L=o.meta({component:M,parameters:{layout:`padded`},decorators:[e=>(0,P.jsx)(`div`,{className:`mx-auto max-w-lg`,children:(0,P.jsx)(e,{})})]}),R=L.story({args:{title:`Automated Insight`,subtitle:`Detected 15 minutes ago`,badge:`Smart Alert`,isCollapsible:!0,onAction:I(),fields:[{name:`insight`,type:`insight`,value:{severity:`warning`,headline:`Mobile Safari checkout drop-off increased`,description:`Step 3 payment validation errors rose by 34% on iOS 18 Safari after the 14:20 UTC deployment.`,metricImpact:`-4.2% conv.`,actionLabel:`Inspect Error Logs`}}]},play:async({args:e,canvas:t,userEvent:n})=>{let r=t.getByRole(`button`,{name:/inspect error logs/i});await n.click(r),await F(e.onAction).toHaveBeenCalledTimes(1)}}),z=L.story({args:{title:`Revenue Signal`,isCollapsible:!1,onAction:I(),fields:[{name:`insight`,type:`insight`,value:{severity:`positive`,headline:`14 Pro workspaces exceeded seat quota`,description:`Accounts hitting 95%+ seat utilization this week have a 3.1x higher Enterprise upgrade rate.`,metricImpact:`+$28K ARR potential`,actionLabel:`View Upgrade Candidates`}}]}}),B=[`ConversionAnomalyWarning`,`GrowthOpportunity`],R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Automated Insight',
    subtitle: 'Detected 15 minutes ago',
    badge: 'Smart Alert',
    isCollapsible: true,
    onAction: fn(),
    fields: [
      {
        name: 'insight',
        type: 'insight',
        value: {
          severity: 'warning',
          headline: 'Mobile Safari checkout drop-off increased',
          description:
            'Step 3 payment validation errors rose by 34% on iOS 18 Safari after the 14:20 UTC deployment.',
          metricImpact: '-4.2% conv.',
          actionLabel: 'Inspect Error Logs',
        },
      },
    ],
  },
  play: async ({ args, canvas, userEvent }) => {
    const btn = canvas.getByRole('button', { name: /inspect error logs/i });
    await userEvent.click(btn);
    await expect(args.onAction).toHaveBeenCalledTimes(1);
  },
})`,...R.input.parameters?.docs?.source}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Revenue Signal',
    isCollapsible: false,
    onAction: fn(),
    fields: [
      {
        name: 'insight',
        type: 'insight',
        value: {
          severity: 'positive',
          headline: '14 Pro workspaces exceeded seat quota',
          description:
            'Accounts hitting 95%+ seat utilization this week have a 3.1x higher Enterprise upgrade rate.',
          metricImpact: '+$28K ARR potential',
          actionLabel: 'View Upgrade Candidates',
        },
      },
    ],
  },
})`,...z.input.parameters?.docs?.source}}}})))()}V();export{R as ConversionAnomalyWarning,z as GrowthOpportunity,B as __namedExportsOrder};