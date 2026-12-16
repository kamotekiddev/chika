/// <reference types="react/next" />
import { cache } from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/api/auth/[...nextauth]/route";

// cache(): one session read per server request, however many loaders ask.
const getSession = cache(async () => {
  return await getServerSession(authOptions);
});
export default getSession;
