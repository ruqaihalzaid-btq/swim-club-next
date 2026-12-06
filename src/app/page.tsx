import { EnrollFlow } from "@/components/EnrollFlow";
import { EnrollmentProvider } from "@/state/EnrollmentProvider";

export default function HomePage() {
  return (
    <EnrollmentProvider>
      <EnrollFlow />
    </EnrollmentProvider>
  );
}
