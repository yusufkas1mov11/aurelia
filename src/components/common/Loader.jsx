import monogram from '../../assets/logo/aurelia-monogram.svg';

export function Loader() {
  return (
    <div className="grid min-h-[55vh] place-items-center bg-white dark:bg-ink" role="status" aria-label="Loading">
      <img src={monogram} alt="" className="h-16 w-16 animate-pulse" />
    </div>
  );
}
