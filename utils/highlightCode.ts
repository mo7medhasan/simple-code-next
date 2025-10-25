export function highlightCode(code: string): string {
    return code
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/(&lt;\/?)([\w-]+)/g, '<span style="color:#569cd6;">$1$2</span>')
      .replace(/\s([\w-]+)=/g, ' <span style="color:#9cdcfe;">$1</span>=')
      .replace(/="([^"]*)"/g, '="<span style="color:#ce9178;">$1</span>"')
      .replace(/(&lt;!--.*?--&gt;)/g, '<span style="color:#6a9955;">$1</span>');
  }
  