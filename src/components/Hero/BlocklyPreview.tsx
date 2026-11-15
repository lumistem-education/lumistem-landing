import { lazy, Suspense, useEffect, useState } from 'react';

const RealBlocklyCanvas = lazy(() => import('./RealBlocklyCanvas').then((module) => ({ default: module.RealBlocklyCanvas })));

export function BlocklyPreview({ className }: { className?: string }) {
    const [ready, setReady] = useState(false);

    useEffect(() => {
        setReady(true);
    }, []);

    const placeholder = <div className={className} aria-label="Vùng xem trước khối lệnh Blockly" />;

    return ready ? (
        <Suspense fallback={placeholder}>
            <RealBlocklyCanvas className={className} />
        </Suspense>
    ) : placeholder;
}
