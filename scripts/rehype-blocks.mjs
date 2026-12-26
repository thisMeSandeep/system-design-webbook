// Prepares each MDX page for highlighting.
// Every piece of readable text gets a data-block id, and the page exports
// `blocks`, a list of [id, text], so saved highlights can be checked against it.
const BLOCKS = new Set(["p", "h2", "h3", "li", "td", "th", "pre"]);
const isElement = (node) => node.type === "element";
const isBlock = (node) => isElement(node) && BLOCKS.has(node.tagName);
const isInline = (node) =>
  (node.type === "text" && node.value.trim()) ||
  node.type === "mdxJsxTextElement" ||
  (isElement(node) && ["strong", "em", "code", "a"].includes(node.tagName));

const text = (node) =>
  node.type === "text"
    ? node.value
    : (node.children ?? []).map((child) => text(child)).join("");
const containsBlock = (node) =>
  (node.children ?? []).some((child) => isBlock(child) || containsBlock(child));

function curlQuotes(value) {
  return value
    .replace(/(^|[\s([{—–/])"/g, "$1“")
    .replace(/"/g, "”")
    .replace(/(^|[\s([{—–/“])'/g, "$1‘")
    .replace(/'/g, "’");
}

export function rehypeBlocks() {
  return (tree) => {
    const blocks = [];
    function visit(node, literal) {
      if (node.type === "text" && !literal)
        node.value = curlQuotes(node.value.replace(/\s*\n\s*/g, " "));
      // <KeyIdea>One line</KeyIdea> arrives as bare text. Give it a paragraph.
      if (node.type === "mdxJsxFlowElement" && node.children.some(isInline))
        node.children = [
          {
            type: "element",
            tagName: "p",
            properties: {},
            children: node.children,
          },
        ];
      const inCode =
        literal || (isElement(node) && ["pre", "code"].includes(node.tagName));
      const mine = isBlock(node) && !containsBlock(node);
      const id = "b" + blocks.length;
      if (mine) {
        node.properties = { ...node.properties, dataBlock: id };
        blocks.push([id, ""]);
      }
      for (const child of node.children ?? []) visit(child, inCode);
      if (mine) blocks[Number(id.slice(1))][1] = text(node);
    }
    visit(tree, false);

    const literal = (value) => ({
      type: "Literal",
      value,
      raw: JSON.stringify(value),
    });
    const array = (elements) => ({ type: "ArrayExpression", elements });
    tree.children.push({
      type: "mdxjsEsm",
      value: "",
      data: {
        estree: {
          type: "Program",
          sourceType: "module",
          body: [
            {
              type: "ExportNamedDeclaration",
              specifiers: [],
              source: null,
              attributes: [],
              declaration: {
                type: "VariableDeclaration",
                kind: "const",
                declarations: [
                  {
                    type: "VariableDeclarator",
                    id: { type: "Identifier", name: "blocks" },
                    init: array(blocks.map((pair) => array(pair.map(literal)))),
                  },
                ],
              },
            },
          ],
        },
      },
    });
  };
}
