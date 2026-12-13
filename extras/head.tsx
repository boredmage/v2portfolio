import DefaultTags from "./default-tags";

export default function Head({
  children,
  defaultCard = true,
}: {
  children?: React.ReactNode;
  defaultCard?: boolean;
}) {
  return (
    <>
      <DefaultTags defaultCard={defaultCard} />
      {children}
    </>
  );
}
