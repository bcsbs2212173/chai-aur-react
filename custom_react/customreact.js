function customRender(reactElement, container) {
    
    // version 1
    /* const domeElement = document.createElement(reactElement.type)
    domeElement.innerHTML = reactElement.children
    domeElement.setAttribute('href', reactElement.props.href)
    domeElement.setAttribute('target', reactElement.props.target)
    container.appendChild(domeElement) */

    // version 2
    const domeElement = document.createElement(reactElement.type)
    domeElement.innerHTML = reactElement.children

    for (const prop in reactEleement.props) {
        if (prop === 'children') continue;
        domeElement.setAttribute(prop, reactElement.props[prop])
    }

    container.appendChild(domeElement)
}


const reactEleement = {
    type: 'a',
    props: {
        href: 'https://www.google.com',
        target: '_blank',
    },
    children: 'Click Me',
}

const maincontainer = document.querySelector('#root')

customRender(reactEleement, maincontainer)