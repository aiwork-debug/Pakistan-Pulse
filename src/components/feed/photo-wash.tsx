import { clsx } from "clsx";
import Image from "next/image";
import { avatarPhotoFor } from "@/lib/avatars";
import type { PublicProfile } from "@/lib/content/profiles";
import { gradientClass } from "@/lib/gradients";

type PhotoWashProps = {
  journalist: PublicProfile;
  className?: string;
};

/**
 * Blurred copy of a profile photo used as a background wash. Photos are only about 200px, so
 * they are never shown large and sharp; heavy blur hides that and still carries the colours.
 */
export function PhotoWash({ journalist, className }: PhotoWashProps) {
  const photo = avatarPhotoFor(journalist.slug);
  return (
    <div aria-hidden="true" className={clsx("absolute overflow-hidden", className)}>
      <div className={clsx("absolute inset-0 bg-linear-to-br", gradientClass(journalist.avatarGradient))} />
      {photo ? (
        <Image src={photo} alt="" fill sizes="200px" className="scale-125 object-cover opacity-70 blur-2xl" />
      ) : null}
    </div>
  );
}
