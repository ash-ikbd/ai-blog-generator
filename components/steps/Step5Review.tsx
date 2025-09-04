import React, { useState } from 'react';
import type { GeneratedContent } from '../../types';
import Button from '../common/Button';

interface Step5Props {
  content: GeneratedContent;
  onReset: () => void;
}

const CopyButton: React.FC<{ textToCopy: string }> = ({ textToCopy }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Button onClick={handleCopy} className="text-xs px-2 py-1">
            {copied ? 'Copied!' : 'Copy'}
        </Button>
    );
};

const Step5Review: React.FC<Step5Props> = ({ content, onReset }) => {
    
    // A simple markdown to HTML renderer
    const renderMarkdown = (markdown: string) => {
        return markdown
            .replace(/^### (.*$)/gim, '<h3 class="text-xl font-bold mt-4 mb-2 text-slate-200">$1</h3>')
            .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold mt-6 mb-3 border-b border-slate-700 pb-2 text-sky-400">$1</h2>')
            .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold mt-8 mb-4 text-sky-300">$1</h1>')
            .replace(/\*\*(.*)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*)\*/g, '<em>$1</em>')
            .replace(/`(.*)`/g, '<code class="bg-slate-700 rounded px-1.5 py-1 text-sm text-amber-300">$1</code>')
            .replace(/^\* (.*$)/gim, '<li class="ml-6 list-disc">$1</li>')
            .replace(/^\s*\n/gm, '<br />');
    };

  return (
    <div className="p-4 sm:p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-sky-400">Generation Complete!</h2>
        <Button onClick={onReset} variant="primary">Start New Post</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            {content.image && (
                <div className="mb-6 rounded-lg overflow-hidden shadow-lg">
                    <img src={content.image} alt={content.imageAltText} className="w-full h-auto object-cover"/>
                </div>
            )}
            <div className="prose prose-invert max-w-none bg-slate-900/50 p-6 rounded-lg border border-slate-700">
                <div className="flex justify-end">
                    <CopyButton textToCopy={`# ${content.title}\n\n${content.blogPost}`} />
                </div>
                <h1 className="text-4xl font-extrabold text-slate-100 mb-4 not-prose">{content.title}</h1>
                 <div dangerouslySetInnerHTML={{ __html: renderMarkdown(content.blogPost) }} />
            </div>
        </div>
        <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <h3 className="font-bold text-lg text-sky-500 mb-2">SEO Keywords</h3>
                 <div className="flex justify-end mb-2">
                    <CopyButton textToCopy={content.keywords} />
                </div>
                <p className="text-slate-300 text-sm">{content.keywords}</p>
            </div>
            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <h3 className="font-bold text-lg text-sky-500 mb-2">SEO Meta Description</h3>
                 <div className="flex justify-end mb-2">
                    <CopyButton textToCopy={content.metaDescription} />
                </div>
                <p className="text-slate-300 text-sm">{content.metaDescription}</p>
            </div>
             <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <h3 className="font-bold text-lg text-sky-500 mb-2">Image Alt Text</h3>
                 <div className="flex justify-end mb-2">
                    <CopyButton textToCopy={content.imageAltText} />
                </div>
                <p className="text-slate-300 text-sm">{content.imageAltText}</p>
            </div>
            {content.sources && content.sources.length > 0 && (
                <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                    <h3 className="font-bold text-lg text-sky-500 mb-2">Fact-Checking Sources</h3>
                    <ul className="space-y-2">
                        {content.sources.map((source, index) => (
                           source.web && <li key={index} className="text-sm">
                                <a href={source.web.uri} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300 break-words">
                                    {source.web.title || source.web.uri}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Step5Review;