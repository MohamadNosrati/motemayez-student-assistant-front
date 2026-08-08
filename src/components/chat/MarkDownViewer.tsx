import { c_parseMarkdown } from "../../lib/config/chatHelpers";

export default function CMarkdownViewer({ text }:any) {

    // Decode escaped characters coming from JSON/API
    text = (text || '')
        .replace(/\\r\\n/g, '\n')
        .replace(/\\n/g, '\n')
        .replace(/\\t/g, '\t')
        .replace(/\\"/g, '"')
        .replace(/\\\\/g, '\\');

    const html = c_parseMarkdown(text);

    return (
        <div className="markdown-viewer prose max-w-none"
            dangerouslySetInnerHTML={{ __html: html }}
        />
    );
}