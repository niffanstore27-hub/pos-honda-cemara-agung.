
const PRODUCTS: Record<string, string> = {
  beat: "https://www.astra-honda.com/product/beat/",
  street: "https://www.astra-honda.com/product/beat-street/",
  scoopy: "https://www.astra-honda.com/product/scoopy/",
  vario: "https://www.astra-honda.com/product/vario-125/",
  pcx: "https://www.astra-honda.com/product/pcx/",
  genio: "https://www.astra-honda.com/product/genio/",
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const model = searchParams.get("model") || "";
  const page = PRODUCTS[model];

  if (!page) {
    return Response.json({ error: "Model tidak ditemukan" }, { status: 404 });
  }

  try {
    const response = await fetch(page, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36",
        "Accept": "text/html",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Halaman produk tidak tersedia");
    }

    const html = await response.text();
    const tags = html.match(/<meta\b[^>]*>/gi) || [];

    let image = "";

    for (const tag of tags) {
      const property = tag.match(
        /\b(?:property|name)\s*=\s*["']([^"']+)["']/i
      );

      if (
        property &&
        ["og:image", "twitter:image"].includes(property[1].toLowerCase())
      ) {
        const content = tag.match(
          /\bcontent\s*=\s*["']([^"']+)["']/i
        );

        if (content) {
          image = content[1]
            .replace(/&amp;/g, "&")
            .replace(/&#038;/g, "&");
          break;
        }
      }
    }

    if (!image) {
      return Response.json(
        { error: "Foto produk tidak ditemukan" },
        { status: 404 }
      );
    }

    const imageUrl = new URL(image, page);

    const host = imageUrl.hostname;

    if (
      imageUrl.protocol !== "https:" ||
      !(host === "astra-honda.com" ||
        host.endsWith(".astra-honda.com"))
    ) {
      return Response.json(
        { error: "Sumber gambar tidak valid" },
        { status: 400 }
      );
    }

    return Response.redirect(imageUrl.toString(), 302);

  } catch (error) {
    return Response.json(
      { error: "Gagal mengambil gambar produk Honda" },
      { status: 500 }
    );
  }
}
