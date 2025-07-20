import { Spinner } from '@/components/ui/spinner';

export default function Loading() {
  // You can add any UI inside Loading, including a Skeleton.
  return (
    <div className="top-50 left-50 transform -translate-x-1/2 -translate-y-1/2">
      <Spinner show={true} />
    </div>
  );
}
