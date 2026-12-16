import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-B_35p2Dp.js";import{n as i,t as a}from"./LineAreaChartCard-ZO9NoCKl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),i(),o=t(),s=r.meta({component:a,parameters:{layout:`padded`},decorators:[e=>(0,o.jsx)(`div`,{className:`mx-auto max-w-2xl`,children:(0,o.jsx)(e,{})})]}),c=s.story({args:{title:`Daily Active Users & Sessions`,subtitle:`Web and mobile telemetry over 7 days`,badge:`7D`,isCollapsible:!0,fields:[{name:`totalDau`,type:`number`,value:{amount:24680,formatted:`24,680 avg DAU`}},{name:`dauTrend`,type:`trend`,value:{delta:9.4,direction:`up`,tone:`positive`,comparisonLabel:`vs. prior 7d`}},{name:`trafficSeries`,type:`line-chart`,value:{variant:`area`,showLegend:!0,series:[{key:`sessions`,label:`Sessions`},{key:`users`,label:`Unique Users`}],data:[{label:`Mon`,sessions:31200,users:21400},{label:`Tue`,sessions:33800,users:22900},{label:`Wed`,sessions:35400,users:24100},{label:`Thu`,sessions:34900,users:23700},{label:`Fri`,sessions:38200,users:26300},{label:`Sat`,sessions:29400,users:20100},{label:`Sun`,sessions:31900,users:22400}]}}]}}),l=s.story({args:{title:`API Latency Percentiles`,subtitle:`p50 vs. p95 vs. p99 (ms)`,isCollapsible:!0,fields:[{name:`latencyChart`,type:`line-chart`,value:{variant:`line`,yAxisUnit:`ms`,showLegend:!0,series:[{key:`p50`,label:`p50`,color:`var(--sd-chart-3)`},{key:`p95`,label:`p95`,color:`var(--sd-chart-1)`},{key:`p99`,label:`p99`,color:`var(--sd-chart-5)`}],data:[{label:`00:00`,p50:22,p95:68,p99:145},{label:`04:00`,p50:19,p95:61,p99:130},{label:`08:00`,p50:28,p95:84,p99:192},{label:`12:00`,p50:34,p95:96,p99:215},{label:`16:00`,p50:31,p95:89,p99:188},{label:`20:00`,p50:25,p95:74,p99:156}]}}]}}),u=[`TrafficAreaChart`,`MultiLineLatencyComparison`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'Daily Active Users & Sessions',
    subtitle: 'Web and mobile telemetry over 7 days',
    badge: '7D',
    isCollapsible: true,
    fields: [
      {
        name: 'totalDau',
        type: 'number',
        value: { amount: 24680, formatted: '24,680 avg DAU' },
      },
      {
        name: 'dauTrend',
        type: 'trend',
        value: { delta: 9.4, direction: 'up', tone: 'positive', comparisonLabel: 'vs. prior 7d' },
      },
      {
        name: 'trafficSeries',
        type: 'line-chart',
        value: {
          variant: 'area',
          showLegend: true,
          series: [
            { key: 'sessions', label: 'Sessions' },
            { key: 'users', label: 'Unique Users' },
          ],
          data: [
            { label: 'Mon', sessions: 31200, users: 21400 },
            { label: 'Tue', sessions: 33800, users: 22900 },
            { label: 'Wed', sessions: 35400, users: 24100 },
            { label: 'Thu', sessions: 34900, users: 23700 },
            { label: 'Fri', sessions: 38200, users: 26300 },
            { label: 'Sat', sessions: 29400, users: 20100 },
            { label: 'Sun', sessions: 31900, users: 22400 },
          ],
        },
      },
    ],
  },
})`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'API Latency Percentiles',
    subtitle: 'p50 vs. p95 vs. p99 (ms)',
    isCollapsible: true,
    fields: [
      {
        name: 'latencyChart',
        type: 'line-chart',
        value: {
          variant: 'line',
          yAxisUnit: 'ms',
          showLegend: true,
          series: [
            { key: 'p50', label: 'p50', color: 'var(--sd-chart-3)' },
            { key: 'p95', label: 'p95', color: 'var(--sd-chart-1)' },
            { key: 'p99', label: 'p99', color: 'var(--sd-chart-5)' },
          ],
          data: [
            { label: '00:00', p50: 22, p95: 68, p99: 145 },
            { label: '04:00', p50: 19, p95: 61, p99: 130 },
            { label: '08:00', p50: 28, p95: 84, p99: 192 },
            { label: '12:00', p50: 34, p95: 96, p99: 215 },
            { label: '16:00', p50: 31, p95: 89, p99: 188 },
            { label: '20:00', p50: 25, p95: 74, p99: 156 },
          ],
        },
      },
    ],
  },
})`,...l.input.parameters?.docs?.source}}}})))()}d();export{l as MultiLineLatencyComparison,c as TrafficAreaChart,u as __namedExportsOrder};