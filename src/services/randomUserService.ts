export type RandomUser = {
  name: { first: string; last: string };
  email: string;
  phone: string;
  cell: string;
  login: { username: string; password: string };
  picture: { thumbnail: string; medium: string; large: string };
};

export async function fetchRandomUser(): Promise<RandomUser> {
  const res = await fetch("https://randomuser.me/api/");
  if (!res.ok) {
    throw new Error(`RandomUser API error: ${res.status}`);
  }
  const json = await res.json();
  return json.results[0] as RandomUser;
}
