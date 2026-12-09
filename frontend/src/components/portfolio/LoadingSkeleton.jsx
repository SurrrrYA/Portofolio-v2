import React from 'react';

const bar = 'animate-pulse rounded bg-slate-200 dark:bg-slate-800';

const LoadingSkeleton = () => (
  <div className="min-h-screen bg-slate-50 px-4 pt-28 dark:bg-slate-950 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-5xl">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="space-y-4">
          <div className={`h-7 w-52 ${bar}`} />
          <div className={`h-12 w-full ${bar}`} />
          <div className={`h-12 w-2/3 ${bar}`} />
          <div className="space-y-2 pt-2">
            <div className={`h-4 w-full ${bar}`} />
            <div className={`h-4 w-11/12 ${bar}`} />
            <div className={`h-4 w-4/5 ${bar}`} />
          </div>
          <div className="flex gap-3 pt-3">
            <div className={`h-11 w-36 ${bar}`} />
            <div className={`h-11 w-36 ${bar}`} />
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="h-56 w-56 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800 sm:h-64 sm:w-64" />
        </div>
      </div>

      <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className={`mx-auto h-8 w-8 rounded-lg ${bar}`} />
            <div className={`mx-auto mt-3 h-6 w-16 ${bar}`} />
            <div className={`mx-auto mt-2 h-3 w-20 ${bar}`} />
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default LoadingSkeleton;
