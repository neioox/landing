const baseURL = 'neioox.github.io/landing'

// default customization applied to the HTML in the main layout.tsx
const style = {
    theme:       'dark',        // dark | light
    neutral:     'gray',        // sand | gray | slate
    brand:       'pink',        // blue | indigo | violet | magenta | pink | red | orange | yellow | moss | green | emerald | aqua | cyan
    accent:      'violet',      // blue | indigo | violet | magenta | pink | red | orange | yellow | moss | green | emerald | aqua | cyan
    solid:       'contrast',    // color | contrast
    solidStyle:  'flat',        // flat | plastic
    border:      'playful',     // rounded | playful | conservative
    surface:     'translucent', // filled | translucent
    transition:  'all',         // all | micro | macro
    scaling:     '100',         // 90 | 95 | 100 | 105 | 110
}

// default metadata
const meta = {
    title: 'Niclas — Software Engineer',
    description: 'Hey, I am Niclas: a software engineer building a worldwide SaaS on Azure, coding since 2019 with Java, TypeScript, Python and React.'
}


// default open graph data
const og = {
    title: 'Niclas — Software Engineer',
    description: 'Projects, stack and contact.',
    type: 'website'
}

// default schema data
const schema = {
    logo: '',
    type: 'Person',
    name: 'Niclas',
    description: 'Software developer.',
    email: ''
}

// social links
const social = {
    github: 'https://github.com/neioox',
}

export { baseURL, style, meta, og, schema, social };