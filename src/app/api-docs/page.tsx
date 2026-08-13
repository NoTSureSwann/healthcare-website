"use client";

import dynamic from 'next/dynamic';
import 'swagger-ui-react/swagger-ui.css';

// Dynamically import swagger-ui-react to avoid SSR issues
const SwaggerUI = dynamic(() => import('swagger-ui-react'), { ssr: false });

export default function ApiDocs() {
  return (
    <div className="bg-white min-h-screen pt-4 pb-12">
      <div className="max-w-4xl mx-auto px-4 mb-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">API Documentation</h1>
        <a href="/" className="text-blue-600 hover:underline font-medium">
          &larr; Back to App
        </a>
      </div>
      <SwaggerUI url="/api/docs/swagger.json" />
    </div>
  );
}
