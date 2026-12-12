# SmartDash

We will create a Smart Dashboard app, with multipage analytics dashboard, with each metrics / group of metrics / charts everything will be on their separate cards, fully responsive.

Here is my initial plan.

## Phase 1: Static Frontend

- create a vite, react, typescript app, with storybook inside the folder `fe`
- in the storybook we will create the different card templates
- the strength of this application will be the numerous, ever expanding card templates as many cards can be created and as many pages
- therefore we will create all the possible analytics card templates
- we will create all these cards in storybooks, so that we can test them with different data
- all the card templates should have their own typescript interface and all of them should be derived from a base card template

### Example Code

```Typescript

interface ICardField {
    name: string
    type: string    // text, number, line-chart, radial-chart
    value: string | number | object // complex json objects if fieldType is, let's say, radial-chart -- need to create different field-value interfaces also
    styles: { [cssProperty: string]: string }    // inline css key:value pair to override
}

interface IBaseCard {
    isCollapsible: boolean
    fields: ICardField[]    // individual card interfaces will override this
}

```

Will define the page structure later, when we have reached this far. Please research the leading analytics dashboards out there, their styles, UI / UX and plan to create 10-20 card templates that can serve most of the analytics need out there.

Before writing any code, please an execution-plan.md, with main phases and detailed substeps as checkboxes, which will be checked once complete.

After completing each main phase, wait for my review before starting the next phase
