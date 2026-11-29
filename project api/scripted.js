const urlApi = "https://api.tvmaze.com/search/shows?q=korean";

const listDrakor = document.getElementById("listDrakor");
const loading = document.getElementById("loading");
const errorMsg = document.getElementById("errorMsg");
const kosong = document.getElementById("kosong");
const inputCari = document.getElementById("inputCari");
const btnRefresh = document.getElementById("btnRefresh");

let dataDrakor = [];

async function ambilDrakor() {
  loading.classList.remove("hidden");
  errorMsg.classList.add("hidden");
  listDrakor.classList.add("hidden");
  kosong.classList.add("hidden");

  try {
    const res = await fetch(urlApi);
    const hasil = await res.json();

    // untuk ambil judul drama, show dan filter yang asalnya Korea Selatan
    dataDrakor = hasil
      .map((item) => item.show)
      .filter(
        (show) =>
          show &&
          (show.network?.country?.code === "KR" ||
            show.webChannel?.country?.code === "KR"),
      );

    tampilkanDrakor(dataDrakor);
  } catch (err) {
    console.error(err);
    errorMsg.textContent = "Gagal ambil data drakor.";
    errorMsg.classList.remove("hidden");
  } finally {
    loading.classList.add("hidden");
  }
}

function tampilkanDrakor(items) {
  if (items.length === 0) {
    listDrakor.classList.add("hidden");
    kosong.classList.remove("hidden");
    return;
  }

  kosong.classList.add("hidden");
  listDrakor.classList.remove("hidden");

  listDrakor.innerHTML = items
    .map((show) => {
      const poster =
        show.image?.medium ||
        "https://via.placeholder.com/300x420?text=No+Image";
      const judul = show.name || "Tanpa Judul";
      const rating = show.rating?.average ?? "-";
      const status = show.status || "-";
      const tahun = show.premiered ? show.premiered.slice(0, 4) : "-";

      return `
      <div class="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <img src="${poster}" alt="${judul}" class="w-full h-60 object-cover bg-gray-200">
        <div class="p-4">
          <h2 class="font-bold text-gray-900 text-base mb-1 line-clamp-1">${judul}</h2>
          <p class="text-xs text-gray-600">Tahun: ${tahun} • Status: ${status}</p>
          <p class="text-xs text-gray-700 font-medium mt-2">Rating: ${rating}</p>
        </div>
      </div>
    `;
    })
    .join("");
}

// cari drakor
inputCari.addEventListener("input", (e) => {
  const kata = e.target.value.toLowerCase().trim();
  const difilter = dataDrakor.filter((show) =>
    (show.name || "").toLowerCase().includes(kata),
  );
  tampilkanDrakor(difilter);
});

btnRefresh.addEventListener("click", () => {
  inputCari.value = "";
  ambilDrakor();
});

ambilDrakor();
