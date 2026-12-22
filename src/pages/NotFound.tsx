const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="text-center">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-primary">Hindi Steps · Class 6</p>
        <h1 className="mb-3 text-5xl font-extrabold">Let’s find your lesson</h1>
        <p className="mb-6 text-lg text-muted-foreground">That page isn’t here, but your Hindi learning can continue.</p>
        <a href="/" className="inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90">
          Back to learning
        </a>
      </div>
    </div>
  );
};

export default NotFound;
