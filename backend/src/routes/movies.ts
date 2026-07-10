import { Router, Request, Response } from "express";
import prisma from "../prisma";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
    try {
        const movies = await prisma.movie.findMany({
            orderBy: { createdAt: "desc" }
        });

        res.json(movies);
    } catch (error) {
        res.status(500).json({ error: "Films are couldn't get." })
    }
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const { title, type, year, rating, posterPath } = req.body;

    if (!title || !type || !year) {
      res.status(400).json({ error: "title, type ve year zorunlu" });
      return;
    }

    const movie = await prisma.movie.create({
      data: {
        title,
        type,
        year,
        rating: rating ?? null,
        watched: false,
        posterPath: posterPath ?? null,
      },
    });
    res.status(201).json(movie);
  } catch (error) {
    res.status(500).json({ error: "Film eklenemedi" });
  }
});

router.patch("/:id", async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const { watched } = req.body;

        const movie = await prisma.movie.update({
            where: { id },
            data: { watched },
        });

        res.json(movie);
    } catch (error) {
        res.status(500).json({ error: "Film güncellenemedi" });
    }
});

router.delete("/:id", async(req: Request, res: Response) =>{
    try {
        const id = Number(req.params.id);

        const movie = await prisma.movie.delete({
            where: { id }
        });

        res.json({ message: "Film is deleted" });
    } catch (error) {
        res.status(500).json({ error: "Film couldn't be deleted" });
    }
});

export default router;