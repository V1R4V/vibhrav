import type { Metadata } from "next"
import CinematicPage from "./cinematic/page"

export const metadata: Metadata = {
  title: { absolute: "Vibhrav Jha" },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
}

export default CinematicPage
