import { Realtime, Toggle } from ".";
import { PageLayout } from "../PageLayout";

export const ControlPage: React.FC = () => {
  return (
    <PageLayout>
      <div className="flex flex-col justify-between sm:flex-row">
        <Toggle />
        <Realtime />
      </div>
    </PageLayout>
  );
};
