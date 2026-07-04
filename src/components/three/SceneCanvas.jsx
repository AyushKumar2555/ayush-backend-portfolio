import { Suspense } from 'react';

const SceneCanvas = ({ children, className = '' }) => (
  <div className={`absolute inset-0 pointer-events-none ${className}`}>
    <Suspense fallback={null}>{children}</Suspense>
  </div>
);

export default SceneCanvas;
