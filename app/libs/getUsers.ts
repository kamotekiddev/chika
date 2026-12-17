import client from "./prismadb";
import getSession from "./getSession";
import { publicUserSelect } from "./publicUser";

const getUsers = async () => {
  const session = await getSession();

  if (!session?.user?.email) return [];

  try {
    const users = await client.user.findMany({
      orderBy: { createdAt: "desc" },
      where: { NOT: { email: session.user.email } },
      select: publicUserSelect,
    });
    return users;
  } catch (error) {
    console.log(error);
    return [];
  }
};

export default getUsers;
