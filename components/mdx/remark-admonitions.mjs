/** Render GitHub-style alerts using the site's existing Admonition component. */
const types = {
  NOTE: 'note',
  TIP: 'tip',
  IMPORTANT: 'info',
  WARNING: 'caution',
  CAUTION: 'danger',
};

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
          ? /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:[ \t]*\r?\n|[ \t]+|$)/.exec(first.value)
          : null;
        if (!marker) return node;

        // Keep the author's text and inline formatting, removing only the marker.
        first.value = first.value.slice(marker[0].length);
        if (!first.value) paragraph.children.shift();
        if (!paragraph.children.length) node.children.shift();
        return {
          type: 'mdxJsxFlowElement',
          name: 'Admonition',
          attributes: [{type: 'mdxJsxAttribute', name: 'type', value: types[marker[1]]}],
          children: node.children,
        };
      });
    }
    visit(tree);
  };
}
