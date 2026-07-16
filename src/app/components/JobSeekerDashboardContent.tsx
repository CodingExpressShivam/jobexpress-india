import React from 'react';

export default function JobSeekerDashboardContent() {
  return (
    <div className="min-h-screen bg-background">
      <div className="px-6 lg:px-8 xl:px-10 2xl:px-12 pb-10 max-w-screen-2xl mx-auto">
        <h1 className="text-2xl font-bold text-foreground mb-6">Welcome to JobExpress</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="rounded-xl border bg-card p-6 shadow-card">
            <h2 className="text-lg font-semibold text-foreground mb-2">Browse Jobs</h2>
            <p className="text-sm text-muted-foreground">
              Explore thousands of job opportunities matched to your skills and interests.
            </p>
          </div>
          <div className="rounded-xl border bg-card p-6 shadow-card">
            <h2 className="text-lg font-semibold text-foreground mb-2">Track Applications</h2>
            <p className="text-sm text-muted-foreground">
              Monitor the status of your job applications in real-time.
            </p>
          </div>
          <div className="rounded-xl border bg-card p-6 shadow-card">
            <h2 className="text-lg font-semibold text-foreground mb-2">AI Career Coach</h2>
            <p className="text-sm text-muted-foreground">
              Get personalized career advice and interview preparation tips.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
