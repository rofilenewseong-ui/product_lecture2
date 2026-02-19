import TopHeader from "@/components/layout/TopHeader";
import PetRegisterForm from "@/components/pet/PetRegisterForm";

export default function PetRegisterPage() {
  return (
    <>
      <TopHeader title="반려동물 등록" showBack />
      <main className="animate-fade-in p-4">
        <p className="mb-6 text-white/60">
          사랑하는 반려동물의 정보를 등록해주세요.
        </p>
        <PetRegisterForm />
      </main>
    </>
  );
}
