import LoadingSpinner from './components/LoadingSpinner';

export default function GlobalLoading() {
  return (
    <div className="min-h-[65vh] flex items-center justify-center">
      <LoadingSpinner message="Loading Barber Services & Experience..." />
    </div>
  );
}
