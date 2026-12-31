
const products: Record<string, string> = {
  beat: "https://www.astra-honda.com/product/beat/",
  street: "https://www.astra-honda.com/product/beat-street/",
  scoopy: "https://www.astra-honda.com/product/scoopy/",
  vario: "https://www.astra-honda.com/product/vario-125/",
  pcx: "https://www.astra-honda.com/product/pcx/",
  genio: "https://www.astra-honda.com/product/genio/",
};

export async function GET(request: Request) {
  try {
    const model = new URL(request.url).searchParams.get("model");

    if (!model || !products[model]) {
      return new Response("Model tidak ditemukan", {
        status: 404,
      });
    }

    const response = await fetch(products[model], {
      headers: {
        "User-Agent": "Mozilla/5.0",
      },
      next: { revalidate: 86400 },
    });

    if (!response.ok) {
      return new Response("Gagal mengambil produk Honda", {
        status: 502,
      });
    }

    const html = await response.text();

    const match =
      html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]*content=["']([^"']+)["'][^>]*property=["']og:image["']/i);

    if (!match) {
      return new Response("Gambar produk tidak ditemukan", {
        status: 404,
      });
    }

    const imageUrl = new URL(
      match[1].replace(/&amp;/g, "&"),
      response.url
    );

    if (!imageUrl.hostname.endsWith("astra-honda.com")) {
      return new Response("Sumber gambar tidak valid", {
        status: 403,
      });
    }

    return Response.redirect(imageUrl.toString(), 302);
  } catch {
    return new Response("Gagal memuat gambar Honda", {
      status: 500,
    });
  }
}
