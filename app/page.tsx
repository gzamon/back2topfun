import {redirect} from "next/navigation"

export default function Root() {
  // Redirect to default language
  redirect("/en")
}