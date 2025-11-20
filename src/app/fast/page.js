// /app/fast/page.js
import { SlowComponent } from "@/components/SlowComponent";
import { Suspense } from "react";

export default function FastPage() {
  return (
    <div>
      <h2>Fast page</h2>
      <Suspense
        fallback={
          <marquee>
            {"Loading....- ..---".split("").map((letter, i) => (
              <span
                key={i}
                className="text-7x1 font-bold
	text-blue-600 inline-block animate-bounce
	hover:text-sky-500 transition-colors"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {letter}
              </span>
            ))}
          </marquee>
        }
      >
        <SlowComponent />
      </Suspense>
    </div>
  );
}
