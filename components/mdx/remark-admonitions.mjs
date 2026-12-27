/** Render GitHub-style alerts using the site's existing Admonition component. */
const types = {
  NOTE: 'note',
  TIP: 'tip',
  IMPORTANT: 'info',
  WARNING: 'caution',
  CAUTION: 'danger',
};

// A custom alert title occupies the marker's line. Keep the following line
// as body text even when Markdown parses both lines into one paragraph.
function splitTitle(children) {
  const title = [];
  for (let i = 0; i < children.length; i++) {
    const child = children[i];
    if (child.type === 'break') return {title, body: children.slice(i + 1)};
    if (child.type === 'text' && child.value.includes('\n')) {
      const newline = child.value.indexOf('\n');
      title.push({...child, value: child.value.slice(0, newline).replace(/\r$/, '')});
      const rest = child.value.slice(newline + 1);
      return {
        title,
        body: [...(rest ? [{...child, value: rest}] : []), ...children.slice(i + 1)],
      };
    }
    title.push(child);
  }
  return {title, body: []};
}

function titleText(node) {
  return node.value ?? node.alt ?? node.children?.map(titleText).join('') ?? '';
}

export default function remarkAdmonitions() {
  return function transform(tree) {
    function visit(parent) {
      if (!parent.children) return;
      parent.children = parent.children.map((node) => {
        visit(node);
        if (node.type !== 'blockquote') return node;
        const paragraph = node.children[0];
        const first = paragraph?.type === 'paragraph' ? paragraph.children[0] : null;
        const marker = first?.type === 'text'
          ? /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?=[ \t\r\n]|$)/.exec(first.value)
          : null;
        if (!marker) return node;

        first.value = first.value.slice(marker[0].length).replace(/^[ \t]+/, '');
        const {title, body} = splitTitle(paragraph.children);
        const customTitle = title.map(titleText).join('').trim();
        paragraph.children = body;
        if (!body.length) node.children.shift();
        return {
          type: 'mdxJsxFlowElement',
          name: 'Admonition',
          attributes: [
            {type: 'mdxJsxAttribute', name: 'type', value: types[marker[1]]},
            ...(customTitle ? [{type: 'mdxJsxAttribute', name: 'title', value: customTitle}] : []),
          ],
          children: node.children,
        };
      });
    }
    visit(tree);
  };
}
