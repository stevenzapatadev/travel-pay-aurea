'use client';

import React from 'react';

// --- UI components ---
const ChatContainer = ({ children }: { children: React.ReactNode }) => (
  <div className="max-w-4xl mx-auto p-8 space-y-6">{children}</div>
);

const ChatMessage = ({
  type = 'user',
  className = '',
  children,
}: {
  type?: 'user' | 'ai';
  className?: string;
  children: React.ReactNode;
}) => (
  <div
    className={`p-4 rounded-lg ${
      type === 'ai' ? 'bg-blue-50' : 'bg-gray-100'
    } ${className}`}
  >
    {children}
  </div>
);

const MessageText = ({ message }: { message: string }) => {
  return (
    <p className="text-gray-800">
      {message}
    </p>
  );
};

const ProgressiveMessage = ({
  progress,
  messages,
}: {
  progress: number;
  messages: Array<{
    text: string;
    type: 'ai' | 'user';
    attachment?: React.ReactNode;
  }>;
}) => (
  <div className="space-y-3">
    {messages.map((msg, idx) => (
      <div key={idx} className="space-y-2">
        <ChatMessage type={msg.type}>
          <MessageText message={msg.text} />
        </ChatMessage>
        {msg.attachment && <div className="ml-4">{msg.attachment}</div>}
      </div>
    ))}
    <div className="text-sm text-gray-500">Progress: {progress}%</div>
  </div>
);

export default function DebugPage() {
  const scrollProgress = 50;

  const chatData = {
    initialMessages: [
      {
        type: 'user' as const,
        message:
          'Implement and open a pull request for the first issue I have assigned to me.',
      },
      {
        type: 'ai' as const,
        message:
          'Sure thing! I can guide you through implementing the issue and opening a pull request. First, I need some details:',
        children: [
          '1. What git repository are you using?',
          '2. What is the issue about?',
          '3. What programming language is involved?',
        ],
        followUp:
          'Once I have this info, I can walk you through the implementation and PR process.',
      },
      {
        type: 'user' as const,
        message:
          "I'm using a self-hosted git instance, and the implementation should be in JavaScript.",
      },
    ],
    progressiveMessages: [
      {
        text: "Got it! Since you're using a self-hosted Git instance, I'll assume you have access to the repo and can push branches directly. Here's a step-by-step guide to implementing your assigned issue and opening a pull request:",
        type: 'ai' as const,
      },
      {
        text: "First, if you haven't cloned the repo yet, navigate to your workspace and run:",
        type: 'ai' as const,
        attachment: (
          <div className="font-mono bg-orange-50 p-2 rounded-md text-sm">
            <p>{'git clone <repo-url>'}</p>
            <p>{'cd <repo-folder>'}</p>
          </div>
        ),
      },
      {
        text: 'Next, find the issue number (let’s say ISSUE-123) and create a new branch:',
        type: 'ai' as const,
        attachment: (
          <div className="font-mono bg-orange-50 p-2 rounded-md text-sm">
            <p>{'git checkout -b feature/ISSUE-123'}</p>
          </div>
        ),
      },
      {
        text:
          'Then, implement the fix. Make the necessary changes in your JavaScript files. If you need help writing the code, just share the issue details with me!',
        type: 'ai' as const,
      },
      {
        text:
          'After testing your code, stage and commit the changes and push to your remote repository:',
        type: 'ai' as const,
        attachment: (
          <div className="font-mono bg-orange-50 p-2 rounded-md text-sm">
            <p>git add .</p>
            <p>
              git commit -m &quot;Fix ISSUE-123: &lt;brief description of
              fix&gt;&quot;
            </p>
            <p>git push origin feature/ISSUE-123</p>
          </div>
        ),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6">
        <h1 className="text-2xl font-bold">Debug Page - Chat UI Structure</h1>
        <p className="text-sm mt-2">
          This page shows the source code structure for the chat interface
        </p>
      </div>

      <div className="container mx-auto p-6">
        <div
          className="space-y-3"
          style={{ transform: `translateY(${-scrollProgress * 4}px)` }}
        >
          <ChatContainer>
            <ChatMessage>
              <MessageText message={chatData.initialMessages[0].message} />
            </ChatMessage>

            <ChatMessage type="ai" className="space-y-4">
              <MessageText message={chatData.initialMessages[1].message} />
              <ul className="list-disc list-inside space-y-1">
                {chatData.initialMessages[1].children?.map((item, idx) => (
                  <li key={idx}>
                    <MessageText message={item} />
                  </li>
                ))}
              </ul>
              <MessageText
                message={chatData.initialMessages[1].followUp || ''}
              />
            </ChatMessage>

            <ChatMessage>
              <MessageText message={chatData.initialMessages[2].message} />
            </ChatMessage>
          </ChatContainer>

          <ProgressiveMessage
            progress={scrollProgress}
            messages={chatData.progressiveMessages}
          />
        </div>

        <div className="mt-12 border-t pt-8">
          <h2 className="text-xl font-bold mb-4">
            Component Structure Visualization
          </h2>
          <div className="bg-gray-900 text-green-400 p-6 rounded-lg font-mono text-sm overflow-x-auto">
            <pre>{`
// This is how the structure maps to JSX:

<div className="space-y-3" style={{y: scrollProgress}}>
  <ChatContainer>
    {/* User Message */}
    <ChatMessage>
      <MessageText message="..." />
    </ChatMessage>

    {/* AI Message with nested children */}
    <ChatMessage type="ai" className="space-y-4">
      <MessageText message="..." />
      <ul>
        <li><MessageText message="1. What git repository..." /></li>
        <li><MessageText message="2. What is the issue..." /></li>
        <li><MessageText message="3. What programming language..." /></li>
      </ul>
      <MessageText message="Once I have this info..." />
    </ChatMessage>

    {/* Another User Message */}
    <ChatMessage>
      <MessageText message="I'm using a self-hosted..." />
    </ChatMessage>
  </ChatContainer>

  {/* Progressive Messages */}
  <ProgressiveMessage
    progress={scrollProgress}
    messages={[
      {
        text: "Got it! Since you're using...",
        type: "ai"
      },
      {
        text: "First, if you haven't cloned...",
        type: "ai",
        attachment: (
          <div className="font-mono bg-orange-50 p-2 rounded-md">
            <p>git clone &lt;repo-url&gt;</p>
            <p>cd &lt;repo-folder&gt;</p>
          </div>
        )
      }
      // ... more messages
    ]}
/>
</div>
            `}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
