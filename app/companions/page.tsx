import { getAllCompanions } from "@/lib/actions/companion.actions";
import CompanionCard from "@/app/components/CompanionCard";
import { getSubjectColor } from "@/lib/utils";
import SearchInput from "@/app/components/SearchInput";
import SubjectFilter from "@/app/components/SubjectFilter";
import { currentUser } from "@clerk/nextjs/server";

interface SearchParams {
  searchParams: Promise<{
    subject?: string;
    topic?: string;
  }>;
}

const CompanionsLibrary = async ({ searchParams }: SearchParams) => {
  const filters = await searchParams;
  const subject = filters.subject ? filters.subject : "";
  const topic = filters.topic ? filters.topic : "";

  const user = await currentUser();
  const currentUserId = user?.id ?? null;

  const companions = await getAllCompanions({ subject, topic });

  return (
    <main>
      <section className="flex justify-between gap-4 max-sm:flex-col">
        <h1>Companion Library</h1>
        <div className="flex gap-4">
          <SearchInput />
          <SubjectFilter />
        </div>
      </section>
      <section className="companions-grid">
        {companions.map((companion) => (
          <CompanionCard
            key={companion.id}
            {...companion}
            color={getSubjectColor(companion.subject)}
            currentUserId={currentUserId}
          />
        ))}
      </section>
    </main>
  );
};

export default CompanionsLibrary;
