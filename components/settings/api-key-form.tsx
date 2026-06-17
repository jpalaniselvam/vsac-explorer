'use client';

import { useState } from 'react';
import { saveApiKey, clearApiKey } from '@/app/settings/actions';
import { Button } from '@/components/ui/button';

interface ApiKeyFormProps {
  maskedKey: string | undefined;
  hasKey: boolean;
}

export function ApiKeyForm({ maskedKey, hasKey }: ApiKeyFormProps): React.ReactNode {
  const [showInput, setShowInput] = useState(!hasKey);
  const [showValue, setShowValue] = useState(false);
  const [inputValue, setInputValue] = useState('');

  return (
    <div className="space-y-4">
      {hasKey && !showInput && (
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm text-zinc-600 dark:text-zinc-400">{maskedKey}</span>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={() => setShowInput(true)}>
              Update key
            </Button>
            <form action={clearApiKey}>
              <Button type="submit" variant="ghost" size="sm">
                Clear key
              </Button>
            </form>
          </div>
        </div>
      )}

      {showInput && (
        <form action={saveApiKey} className="space-y-3">
          <div>
            <label htmlFor="apiKey" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
              UMLS API Key
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  id="apiKey"
                  name="apiKey"
                  type={showValue ? 'text' : 'password'}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Enter your UMLS API key"
                  required
                  autoComplete="off"
                  className="block w-full rounded-md border border-zinc-200 bg-white px-3 py-2 pr-10 text-sm text-zinc-900 placeholder-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100"
                />
                <button
                  type="button"
                  onClick={() => setShowValue((v) => !v)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-zinc-400 hover:text-zinc-600"
                  aria-label={showValue ? 'Hide key' : 'Show key'}
                >
                  {showValue ? (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                      <path d="M10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
                      <path fillRule="evenodd" d="M.664 10.59a1.651 1.651 0 010-1.186A10.004 10.004 0 0110 3c4.257 0 7.893 2.66 9.336 6.41.147.381.146.804 0 1.186A10.004 10.004 0 0110 17c-4.257 0-7.893-2.66-9.336-6.41zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                      <path fillRule="evenodd" d="M3.28 2.22a.75.75 0 00-1.06 1.06l14.5 14.5a.75.75 0 101.06-1.06l-1.745-1.745a10.029 10.029 0 003.3-4.38 1.651 1.651 0 000-1.185A10.004 10.004 0 009.999 3a9.956 9.956 0 00-4.744 1.194L3.28 2.22zM7.752 6.69l1.092 1.092a2.5 2.5 0 013.374 3.373l1.091 1.092a4 4 0 00-5.557-5.557z" clipRule="evenodd" />
                      <path d="M10.748 13.93l2.523 2.523a10.003 10.003 0 01-3.27.547c-4.258 0-7.894-2.66-9.337-6.41a1.651 1.651 0 010-1.186A10.007 10.007 0 012.839 6.02L6.07 9.252a4 4 0 004.678 4.678z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button type="submit" disabled={inputValue.trim() === ''}>
              Save key
            </Button>
            {hasKey && (
              <Button variant="secondary" size="sm" type="button" onClick={() => setShowInput(false)}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
