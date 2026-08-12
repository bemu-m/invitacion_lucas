type Corner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

const positionClasses: Record<Corner, string> = {
  'top-left': 'top-0 left-0 -translate-x-6 -translate-y-6 rotate-[15deg]',
  'top-right': 'top-0 right-0 translate-x-6 -translate-y-6 -rotate-[15deg] scale-x-[-1]',
  'bottom-left': 'bottom-0 left-0 -translate-x-6 translate-y-6 -rotate-[15deg] scale-y-[-1]',
  'bottom-right': 'bottom-0 right-0 translate-x-6 translate-y-6 rotate-[15deg] scale-[-1]',
};

export default function PlantCorner({ corner }: { corner: Corner }) {
  return (
    <div className={`pointer-events-none absolute z-0 ${positionClasses[corner]}`} aria-hidden="true">
      <div className="relative h-24 w-16">
        <span className="leaf-shape leaf-shape--round absolute left-0 top-4 h-14 w-9" />
        <span className="leaf-shape leaf-shape--pointed absolute left-6 top-0 h-16 w-8 rotate-12" />
        <span className="leaf-shape leaf-shape--round absolute left-3 top-10 h-10 w-7 -rotate-6" />
      </div>
    </div>
  );
}
