import { useState } from 'react';
import { useBuilderStore } from '@rjsf-builder/store/builder-store';

export function SchemaOutput() {
  const { schema, uiSchema } = useBuilderStore();
  const [activeTab, setActiveTab] = useState<'schema' | 'uiSchema'>('schema');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const content = activeTab === 'schema' ? schema : uiSchema;
    navigator.clipboard.writeText(JSON.stringify(content, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const displayContent = activeTab === 'schema' ? schema : uiSchema;

  return (
    <div className="schema-output">
      <div className="schema-output__header">
        <div className="schema-output__tabs">
          <button
            className={`schema-output__tab ${activeTab === 'schema' ? 'schema-output__tab--active' : ''}`}
            onClick={() => setActiveTab('schema')}
          >
            JSON Schema
          </button>
          <button
            className={`schema-output__tab ${activeTab === 'uiSchema' ? 'schema-output__tab--active' : ''}`}
            onClick={() => setActiveTab('uiSchema')}
          >
            UI Schema
          </button>
        </div>
        <button className="schema-output__copy" onClick={handleCopy} title="Copy to clipboard">
          {copied ? '✓ Copied' : '📋 Copy'}
        </button>
      </div>

      <pre className="schema-output__content">
        <code>{JSON.stringify(displayContent, null, 2)}</code>
      </pre>
    </div>
  );
}
