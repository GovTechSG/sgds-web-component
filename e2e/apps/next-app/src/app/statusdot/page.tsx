import { StatusDot } from "../components/StatusDot";

export default function StatusDotPage() {
  return (
    <div className="sgds-container-sidebar sgds:py-layout-md">
      <h1 className="sgds:text-display-sm sgds:font-bold sgds:leading-xl sgds:tracking-tighter sgds:mb-gap-text-2-xl">StatusDot</h1>
      <div className="sgds:mt-gap-text-md">
        <StatusDot />
      </div>
    </div>
  );
}
