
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
    return Response.json(
      { error: "Model motor tidak ditemukan" },
      { status: 404 }
    );
  }

  try {
    const response = await fetch(page, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Accept": "text/html",
      },
      next: { revalidate: 86400 },
    });

    if (!response.ok) {
      throw new Error("Gagal mengambil halaman Astra Honda");
    }

    const html = await response.text();

    const tags = html.match(/<meta\b[^>]*>/gi) || [];

    let image = "";

    for (const tag of tags) {
      if (
        /property=["']og:image["']/i.test(tag) ||
        /name=["']twitter:image["']/i.test(tag)
      ) {
        const match = tag.match(/content=["']([^"']+)["']/i);

        if (match) {
          image = match[1];
          break;
        }
      }
    }

    if (!image) {
      return Response.json(
        { error: "Gambar produk belum ditemukan di halaman resmi" },
        { status: 404 }
      );
    }

    const imageUrl = new URL(image, page);

    if (
      imageUrl.protocol !== "https:" ||
      imageUrl.hostname !== "www.astra-honda.com"
    ) {
      return Response.json(
        { error: "Alamat gambar tidak valid" },
        { status: 400 }
      );
    }

    return Response.redirect(imageUrl.toString(), 302);

  } catch (error) {
    return Response.json(
      { error: "Gagal memuat gambar motor Honda" },
      { status: 500 }
    );
  }
}
