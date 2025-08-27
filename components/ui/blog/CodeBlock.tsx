// components/CodeBlock.tsx
import React from 'react'
import { Highlight, themes} from 'prism-react-renderer'


interface CodeBlockProps {
  code: string
  language?: string
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code, language = 'python' }) => (
  <Highlight 
    code={code.trim()} 
    language={language} 
    theme={themes.vsDark} // Use the theme you want
>
    {({ className, style, tokens, getLineProps, getTokenProps }) => (
      <pre className={`${className} rounded-md p-4 overflow-auto text-sm`} style={style}>
        {tokens.map((line, i) => (
          <div key={i} {...getLineProps({ line })}>
            {line.map((token, key) => (
              <span key={key} {...getTokenProps({ token })} />
            ))}
          </div>
        ))}
      </pre>
    )}
  </Highlight>
)

export default CodeBlock