import Image from "next/image";

type ServiceCardProps = {
  title: string;
  description: string;
  icon?: string;
};

export default function ServicesCard({
  title,
  description,
  icon,
}: ServiceCardProps) {
  return (
    <div
      className="bg-white flex flex-col items-center justify-between
                 rounded-lg shadow-lg p-6 h-full" // h-full ensures it stretches
    >
      <div className="flex flex-col items-center">
        {icon && (
          <Image src={`/Services/${icon}`} alt={title} width={80} height={80} />
        )}
        <h3 className="md:text-2xl font-bold mt-4 mb-4 text-center">{title}</h3>
      </div>
      <p className="text-center flex-1">{description}</p>{" "}
      {/* flex-1 stretches content */}
    </div>
  );
}
