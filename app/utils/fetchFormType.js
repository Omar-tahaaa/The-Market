import { JSON_URL } from "../utils/api";

export default async function fetchFormType(formType) {
  try {
    const response = await fetch(`${JSON_URL}/${formType}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    throw new Error("Failed to load form");
  }
}
