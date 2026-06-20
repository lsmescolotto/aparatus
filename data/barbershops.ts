import {Barbershop} from "@/generated/prisma/client";
import {prisma} from "@/lib/prisma";

export const getBarbershops = async (): Promise<Barbershop[]> => {
  try {
    const barbershops = await prisma.barbershop.findMany();
    return barbershops;
  } catch (error) {
    console.error("Error fetching barbershops", error);
    return [];
  }
};

export const getPopularBarbershops = async (): Promise<Barbershop[]> => {
  try {
    const barbershops = await prisma.barbershop.findMany({
      orderBy: {name: "desc"},
    });
    return barbershops;
  } catch (error) {
    console.error("Error fetching barbershops", error);
    return [];
  }
};
