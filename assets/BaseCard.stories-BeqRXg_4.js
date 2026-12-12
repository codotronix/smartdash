import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,W as r,n as i,r as a}from"./iframe-CufwSvk0.js";import{n as o,t as s}from"./BaseCard-Bjws_2vJ.js";var c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{r(),i(),o(),c=t(),n(),{expect:l}=__STORYBOOK_MODULE_TEST__,u=a.meta({component:s,parameters:{layout:`padded`},decorators:[e=>(0,c.jsx)(`div`,{className:`mx-auto max-w-md`,children:(0,c.jsx)(e,{})})]}),d=u.story({args:{title:`Active Sessions`,subtitle:`Real-time connected users`,badge:`Live`,isCollapsible:!0,fields:[{name:`placeholder`,type:`text`,value:`ok`}],children:(0,c.jsx)(`div`,{className:`text-sm text-[var(--sd-text-secondary)]`,children:`Card body slot — any analytics template renders inside this shell.`})}}),f=u.story({args:{...d.input.args,title:`Collapsible Card`,isCollapsible:!0},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:/collapse collapsible card/i});await l(n).toHaveAttribute(`aria-expanded`,`true`),await t.click(n),await l(n).toHaveAttribute(`aria-expanded`,`false`)}}),p=u.story({args:{title:`Monthly Recurring Revenue`,subtitle:`Syncing Stripe ledger...`,isCollapsible:!1,isLoading:!0}}),m=u.story({args:{title:`Conversion Events`,subtitle:`Last 24 hours`,isCollapsible:!1,fields:[],emptyMessage:`No conversion events recorded yet.`}}),h=u.story({name:`Error`,args:{title:`API Error Rate`,subtitle:`us-east-1 cluster`,isCollapsible:!1,error:`Upstream telemetry timeout after 5000ms.`}}),g=u.story({args:{title:`Custom Styled Card`,subtitle:`Demonstrates inline CSS overrides via styles prop`,isCollapsible:!0,styles:{"border-color":`var(--sd-accent)`,"border-width":`1.5px`},fields:[{name:`note`,type:`text`,value:`Styled`}],children:(0,c.jsxs)(`p`,{className:`text-sm text-[var(--sd-text-secondary)]`,children:[`Border overridden using `,(0,c.jsx)(`code`,{children:`styles`}),` key-value map.`]})}}),_=[`Default`,`CollapsibleInteraction`,`Loading`,`Empty`,`ErrorState`,`CustomStyled`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Active Sessions',
    subtitle: 'Real-time connected users',
    badge: 'Live',
    isCollapsible: true,
    fields: [{ name: 'placeholder', type: 'text', value: 'ok' }],
    children: (
      <div className="text-sm text-[var(--sd-text-secondary)]">
        Card body slot — any analytics template renders inside this shell.
      </div>
    ),
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Default.input.args,
    title: 'Collapsible Card',
    isCollapsible: true,
  },
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole('button', { name: /collapse collapsible card/i });
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  },
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Monthly Recurring Revenue',
    subtitle: 'Syncing Stripe ledger...',
    isCollapsible: false,
    isLoading: true,
  },
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Conversion Events',
    subtitle: 'Last 24 hours',
    isCollapsible: false,
    fields: [],
    emptyMessage: 'No conversion events recorded yet.',
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  name: 'Error',
  args: {
    title: 'API Error Rate',
    subtitle: 'us-east-1 cluster',
    isCollapsible: false,
    error: 'Upstream telemetry timeout after 5000ms.',
  },
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Custom Styled Card',
    subtitle: 'Demonstrates inline CSS overrides via styles prop',
    isCollapsible: true,
    styles: {
      'border-color': 'var(--sd-accent)',
      'border-width': '1.5px',
    },
    fields: [{ name: 'note', type: 'text', value: 'Styled' }],
    children: (
      <p className="text-sm text-[var(--sd-text-secondary)]">
        Border overridden using <code>styles</code> key-value map.
      </p>
    ),
  },
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{f as CollapsibleInteraction,g as CustomStyled,d as Default,m as Empty,h as ErrorState,p as Loading,_ as __namedExportsOrder};