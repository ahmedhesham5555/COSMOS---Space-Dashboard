var todaybtn = document.querySelector(".tt");
var todaySection = document.querySelector("#today-in-space");
var launchesbtn = document.querySelector(".ll");
var launchesSection = document.querySelector("#launches");
var planetsbtn = document.querySelector(".pp");
var planetsSection = document.querySelector("#planets");
var data;
var launchesdata;

function rest() {
  todaybtn.classList.remove("bg-blue-500/10", "text-blue-400");
  launchesbtn.classList.remove("bg-blue-500/10", "text-blue-400");
  planetsbtn.classList.remove("bg-blue-500/10", "text-blue-400");
}

todaybtn.addEventListener("click", function (e) {
  e.preventDefault();

  // sections
  todaySection.classList.remove("hidden");
  launchesSection.classList.add("hidden");
  planetsSection.classList.add("hidden");

  // active
  rest();
  todaybtn.classList.add("bg-blue-500/10", "text-blue-400");
});

launchesbtn.addEventListener("click", function (e) {
  e.preventDefault();

  todaySection.classList.add("hidden");
  launchesSection.classList.remove("hidden");
  planetsSection.classList.add("hidden");

  rest();
  launchesbtn.classList.add("bg-blue-500/10", "text-blue-400");
  displaylaunches(launchesdata);
});

planetsbtn.addEventListener("click", function (e) {
  e.preventDefault();

  todaySection.classList.add("hidden");
  launchesSection.classList.add("hidden");
  planetsSection.classList.remove("hidden");

  rest();
  planetsbtn.classList.add("bg-blue-500/10", "text-blue-400");
});
async function test() {
  var respons = await fetch(
    "https://api.nasa.gov/planetary/apod?api_key=RdbT2THemgfn7A1A4OXXyti5Wl1lMlHaw8rss0md"
  );
  data = await respons.json();
  var respons2 = await fetch(
    "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10"
  );
  launchesdata = await respons2.json();
  planetsSection.classList.add("hidden");

  displaytodayinspace(data);

  //   console.log(launches.results);
}
test();
function displaytodayinspace(list) {
  var cartona = `<div class="max-w-7xl mx-auto">
          <div
            class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6"
          >
            <div>
              <h2 class="text-xl md:text-2xl font-space font-bold mb-1">
                Today in Space
              </h2>
              <p id="apod-date" class="text-slate-400 text-xs md:text-sm">
                Astronomy Picture of the Day - ${list.date}
              </p>
            </div>
            <div class="flex items-center space-x-2 md:space-x-3">
              <label for="apod-date-input" class="date-input-wrapper">
                <input
                  type="date"
                  id="apod-date-input"
                  class="custom-date-input"
                  value="2024-03-14"
                  max=""
                  min="1995-06-16"
                />
                <span class="text-sm">${list.date}</span>
              </label>
              <button
                id="load-date-btn"
                class="px-3 md:px-4 py-2 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold text-sm flex items-center space-x-1 md:space-x-2"
              >
                <i class="fas fa-search"></i>
                <span class="sm:inline">Load</span>
              </button>
              <button
                id="today-apod-btn"
                class="px-3 md:px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl hover:bg-slate-700 transition-colors font-semibold text-sm"
              >
                Today
              </button>
            </div>
          </div>
          <div class="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
            <div class="xl:col-span-2">
              <div
                id="apod-image-container"
                class="relative rounded-2xl overflow-hidden group h-[300px] md:h-[400px] lg:h-[600px] bg-slate-800/50 flex items-center justify-center"
              >
                <div id="apod-loading" class="text-center hidden">
                  <i
                    class="fas fa-spinner fa-spin text-4xl text-blue-400 mb-4"
                  ></i>
                  <p class="text-slate-400">Loading today's image...</p>
                </div>
                <!-- Using a placeholder image or one from assets if available. Using a reliable external placeholder for now or a relative path if we knew one. Sticking to a colored placeholder div if no image, but let's try a realistic placeholder or just the rocket icon style used elsewhere if we want to be safe. But user wants design. I'll use a relative path assuming assets exist or a generic space placeholder. -->
                <img
                  id="apod-image"
                  class="w-full h-full object-cover"
                  src=${list.url}
                  alt="Astronomy Picture of the Day"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <div class="absolute bottom-6 left-6 right-6">
                    <button
                      class="w-full py-3 bg-white/10 backdrop-blur-md rounded-lg font-semibold hover:bg-white/20 transition-colors"
                    >
                      <i class="fas fa-expand mr-2"></i>View Full Resolution
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div class="space-y-4 md:space-y-6">
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6"
              >
                <h3
                  id="apod-title"
                  class="text-lg md:text-2xl font-semibold mb-3 md:mb-4"
                >
                  ${list.title}
                </h3>
                <div
                  class="flex items-center space-x-4 mb-4 text-sm text-slate-400"
                >
                  <span id="apod-date-detail"
                    ><i class="far fa-calendar mr-2"></i>${list.date}</span
                  >
                </div>
                <p
                  id="apod-explanation"
                  class="text-slate-300 leading-relaxed mb-4"
                >
                  ${list.explanation}
                </p>
                <div
                  id="apod-copyright"
                  class="text-xs text-slate-400 italic mb-4"
                >
                  &copy; ${list.copyright}
                </div>
              </div>
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
              >
                <h4 class="font-semibold mb-3 flex items-center">
                  <i class="fas fa-info-circle text-blue-400 mr-2"></i>
                  Image Details
                </h4>
                <div class="space-y-3 text-sm">
                  <div class="flex justify-between">
                    <span class="text-slate-400">Date</span>
                    <span id="apod-date-info" class="font-medium"
                      >${list.date}</span
                    >
                  </div>
                  <div class="flex justify-between">
                    <span class="text-slate-400">Media Type</span>
                    <span id="apod-media-type" class="font-medium">Image</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-slate-400">Source</span>
                    <span class="font-medium">NASA APOD</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>`;
  document.querySelector("#today-in-space").innerHTML = cartona;
}
function displaylaunches(list) {
  var cartona = `
     <div class="max-w-7xl mx-auto">
           <div class="mb-6 md:mb-8">
             <h2 class="text-2xl md:text-3xl font-space font-bold mb-2">
               Upcoming Launches
             </h2>
             <p class="text-slate-400 text-sm md:text-base">
               Real-time tracking of the next missions to space
             </p>
           </div>
           <div id="featured-launch" class="mb-8">
             <!-- STATIC FEATURED LAUNCH -->
             <div
               class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
             >
               <div
                 class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
               ></div>
               <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                 <div class="flex flex-col justify-between">
                   <div>
                     <div class="flex items-center gap-3 mb-4">
                       <span
                         class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                       >
                         <i class="fas fa-star"></i>
                         Featured Launch
                       </span>
                       <span
                         class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
                       >
                         Go
                       </span>
                     </div>
                     <h3 class="text-3xl font-bold mb-3 leading-tight">
                         ${list.results[0].name}
                     </h3>
                     <div
                       class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                     >
                       <div class="flex items-center gap-2">
                         <i class="fas fa-building"></i>
                         <span>${
                           list.results[0].launch_service_provider.name
                         }</span>
                       </div>
                       <div class="flex items-center gap-2">
                         <i class="fas fa-rocket"></i>
                         <span>${
                           list.results[0].rocket.configuration.name
                         }</span>
                       </div>
                     </div>
                     <div
                       class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6"
                     >
                       <i class="fas fa-clock text-2xl text-blue-400"></i>
                       <div>
                         <p class="text-2xl font-bold text-blue-400">2</p>
                         <p class="text-xs text-slate-400">Days Until Launch</p>
                       </div>
                     </div>
                     <div class="grid xl:grid-cols-2 gap-4 mb-6">
                       <div class="bg-slate-900/50 rounded-xl p-4">
                         <p
                           class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                         >
                           <i class="fas fa-calendar"></i>
                           Launch Date
                         </p>
                         <p class="font-semibold">${new Date(
                           list.results[0].net
                         ).toLocaleDateString("en-US", {
                           weekday: "long",
                           year: "numeric",
                           month: "long",
                           day: "numeric",
                         })}</p>
                       </div>
                       <div class="bg-slate-900/50 rounded-xl p-4">
                         <p
                           class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                         >
                           <i class="fas fa-clock"></i>
                           Launch Time
                         </p>
                         <p class="font-semibold">${new Date(
                           list.results[0].net
                         ).toLocaleTimeString("en-US", {
                           hour: "2-digit",
                           minute: "2-digit",
                           hour12: true,
                           timeZone: "UTC",
                         })} UTC</p>
                       </div>
                       <div class="bg-slate-900/50 rounded-xl p-4">
                         <p
                           class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                         >
                           <i class="fas fa-map-marker-alt"></i>
                           Location
                         </p>
                         <p class="font-semibold text-sm">${
                           list.results[0].pad.location.name
                         }</p>
                       </div>
                       <div class="bg-slate-900/50 rounded-xl p-4">
                         <p
                           class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                         >
                           <i class="fas fa-globe"></i>
                           Country
                         </p>
                         <p class="font-semibold">${
                           list.results[0].pad.location.country.name
                         }</p>
                       </div>
                     </div>
                     <p class="text-slate-300 leading-relaxed mb-6">
                       ${list.results[0].mission.description}
                     </p>
                   </div>
                   <div class="flex flex-col md:flex-row gap-3">
                     <button
                       class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                     >
                       <i class="fas fa-info-circle"></i>
                       View Full Details
                     </button>
                     <div class="icons self-end md:self-center">
                       <button
                         class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                       >
                         <i class="far fa-heart"></i>
                       </button>
                       <button
                         class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                       >
                         <i class="fas fa-bell"></i>
                       </button>
                     </div>
                   </div>
                 </div>
                 <div class="relative">
                   <div
                     class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                   >
                    <img src="./assets/images/launch-placeholder.png" alt="Long March 8A | Unknown Payload" class="w-full h-full object-cover" onerror="this.onerror=null; this.src='./assets/images/launch-placeholder.png';" />

                    
                     <div
                       class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                     ></div>
                   </div>
                 </div>
               </div>
             </div>
           </div>
           <div class="mb-6">
             <h3 class="text-xl font-semibold mb-4">All Upcoming Launches</h3>
           </div>
           <div
             id="launches-grid"
             class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
           >
             <!-- STATIC LAUNCH CARD 1 -->
             <div
               class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
             >
               <div
                 class="relative h-48 bg-slate-900/50 flex items-center overflow-hidden justify-center "
               >
                  <img src="${
                    list.results[1].image?.image_url ||
                    "/assets/images/launch-placeholder.png"
                  }" class="launch-img"/>
                 <div class="absolute top-3 right-3">
                   <span
                     class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                   >
                     Go
                   </span>
                 </div>
               </div>
               <div class="p-5">
                 <div class="mb-3">
                   <h4
                     class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                   >
                      ${list.results[1].name}
                   </h4>
                   <p class="text-sm text-slate-400 flex items-center gap-2">
                     <i class="fas fa-building text-xs"></i>
                     ${list.results[1].launch_service_provider.name}
                   </p>
                 </div>
                 <div class="space-y-2 mb-4">
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-calendar text-slate-500 w-4"></i>
                     <span class="text-slate-300">${new Date(
                       list.results[1].net
                     ).toLocaleDateString("en-US", {
                       month: "short",
                       day: "numeric",
                       year: "numeric",
                     })}</span>

                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-clock text-slate-500 w-4"></i>
                     <span class="text-slate-300">${new Date(
                       list.results[1].net
                     ).toLocaleTimeString("en-US", {
                       hour: "2-digit",
                       minute: "2-digit",
                       hour12: true,
                       timeZone: "UTC",
                     })} UTC</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-rocket text-slate-500 w-4"></i>
                     <span class="text-slate-300">${
                       list.results[1].rocket.configuration.name
                     }</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                     <span class="text-slate-300 line-clamp-1">${
                       list.results[1].pad.location.name
                     }</span>
                   </div>
                 </div>
                 <div
                   class="flex items-center gap-2 pt-4 border-t border-slate-700"
                 >
                   <button
                     class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                   >
                     Details
                   </button>
                   <button
                     class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                   >
                     <i class="far fa-heart"></i>
                   </button>
                 </div>
               </div>
             </div>
             <!-- STATIC LAUNCH CARD 2 -->
             <div
               class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
             >
               <div
                 class="relative h-48 bg-slate-900/50 flex items-center overflow-hidden justify-center"
               >
                 <img src="${
                   list.results[2].image?.image_url ||
                   "/assets/images/launch-placeholder.png"
                 }" class="launch-img"/>

                 <div class="absolute top-3 right-3">
                   <span
                     class="px-3 py-1 bg-yellow-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                   >
                     TBC
                   </span>
                 </div>
               </div>
               <div class="p-5">
                 <div class="mb-3">
                   <h4
                     class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                   >
                      ${list.results[2].name}
                   </h4>
                   <p class="text-sm text-slate-400 flex items-center gap-2">
                     <i class="fas fa-building text-xs"></i>
                     ${list.results[2].launch_service_provider.name}
                   </p>
                 </div>
                 <div class="space-y-2 mb-4">
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-calendar text-slate-500 w-4"></i>
                     <span class="text-slate-300">${new Date(
                       list.results[2].net
                     ).toLocaleDateString("en-US", {
                       month: "short",
                       day: "numeric",
                       year: "numeric",
                     })}</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-clock text-slate-500 w-4"></i>
                     <span class="text-slate-300">${new Date(
                       list.results[2].net
                     ).toLocaleTimeString("en-US", {
                       hour: "2-digit",
                       minute: "2-digit",
                       hour12: true,
                       timeZone: "UTC",
                     })} UTC</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-rocket text-slate-500 w-4"></i>
                     <span class="text-slate-300">${
                       list.results[2].rocket.configuration.name
                     }</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${
                      list.results[2].pad.location.name
                    }</span>

                   </div>
                 </div>
                 <div
                   class="flex items-center gap-2 pt-4 border-t border-slate-700"
                 >
                   <button
                     class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                   >
                     Details
                   </button>
                   <button
                     class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                   >
                     <i class="far fa-heart"></i>
                   </button>
                 </div>
               </div>
             </div>
             <!-- STATIC LAUNCH CARD 4 -->
             <div
               class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
              >
               <div
                 class="relative h-48 bg-slate-900/50 flex items-center overflow-hidden justify-center"
               >
                  <img src="${
                    list.results[3].image?.image_url ||
                    "/assets/images/launch-placeholder.png"
                  } "class="launch-img"/>
                 <div class="absolute top-3 right-3">
                   <span
                     class="px-3 py-1 bg-blue-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                   >
                     TBD
                   </span>
                 </div>
               </div>
               <div class="p-5">
                 <div class="mb-3">
                   <h4
                     class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                   >
                      ${list.results[3].name}
                   </h4>
                   <p class="text-sm text-slate-400 flex items-center gap-2">
                     <i class="fas fa-building text-xs"></i>
                    ${list.results[3].launch_service_provider.name}
                   </p>
                 </div>
                 <div class="space-y-2 mb-4">
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-calendar text-slate-500 w-4"></i>
                     <span class="text-slate-300">${new Date(
                       list.results[3].net
                     ).toLocaleDateString("en-US", {
                       month: "short",
                       day: "numeric",
                       year: "numeric",
                     })}</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-clock text-slate-500 w-4"></i>
                     <span class="text-slate-300">${new Date(
                       list.results[3].net
                     ).toLocaleTimeString("en-US", {
                       hour: "2-digit",
                       minute: "2-digit",
                       hour12: true,
                       timeZone: "UTC",
                     })} UTC</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-rocket text-slate-500 w-4"></i>
                     <span class="text-slate-300">${
                       list.results[3].rocket.configuration.name
                     }</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                   <span class="text-slate-300 line-clamp-1">${
                     list.results[3].pad.location.name
                   }</span>

                   </div>
                 </div>
                 <div
                   class="flex items-center gap-2 pt-4 border-t border-slate-700"
                 >
                   <button
                     class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                   >
                     Details
                   </button>
                   <button
                     class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                   >
                     <i class="far fa-heart"></i>
                   </button>
                 </div>
               </div>
             </div>
              <!-- STATIC LAUNCH CARD 4 -->
             <div
               class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
              >
               <div
                 class="relative h-48 bg-slate-900/50 flex items-center overflow-hidden justify-center"
               >
                  <img src="/assets/images/launch-placeholder.png " class="launch-img"/>
                 <div class="absolute top-3 right-3">
                   <span
                     class="px-3 py-1 bg-blue-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                   >
                     TBD
                   </span>
                 </div>
               </div>
               <div class="p-5">
                 <div class="mb-3">
                   <h4
                     class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                   >
                      ${list.results[4].name}
                   </h4>
                   <p class="text-sm text-slate-400 flex items-center gap-2">
                     <i class="fas fa-building text-xs"></i>
                    ${list.results[4].launch_service_provider.name}
                   </p>
                 </div>
                 <div class="space-y-2 mb-4">
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-calendar text-slate-500 w-4"></i>
                     <span class="text-slate-300">${new Date(
                       list.results[4].net
                     ).toLocaleDateString("en-US", {
                       month: "short",
                       day: "numeric",
                       year: "numeric",
                     })}</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-clock text-slate-500 w-4"></i>
                     <span class="text-slate-300">${new Date(
                       list.results[4].net
                     ).toLocaleTimeString("en-US", {
                       hour: "2-digit",
                       minute: "2-digit",
                       hour12: true,
                       timeZone: "UTC",
                     })} UTC</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-rocket text-slate-500 w-4"></i>
                     <span class="text-slate-300">${
                       list.results[4].rocket.configuration.name
                     }</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                   <span class="text-slate-300 line-clamp-1">${
                     list.results[4].pad.location.name
                   }</span>

                   </div>
                 </div>
                 <div
                   class="flex items-center gap-2 pt-4 border-t border-slate-700"
                 >
                   <button
                     class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                   >
                     Details
                   </button>
                   <button
                     class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                   >
                     <i class="far fa-heart"></i>
                   </button>
                 </div>
               </div>
             </div>
             <!-- STATIC LAUNCH CARD 5 -->
             <div
               class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
              >
               <div
                 class="relative h-48 bg-slate-900/50 flex items-center overflow-hidden justify-center"
               >
                  <img src="/assets/images/launch-placeholder.png " class="launch-img"/>
                 <div class="absolute top-3 right-3">
                   <span
                     class="px-3 py-1 bg-blue-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                   >
                     TBD
                   </span>
                 </div>
               </div>
               <div class="p-5">
                 <div class="mb-3">
                   <h4
                     class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                   >
                      ${list.results[5].name}
                   </h4>
                   <p class="text-sm text-slate-400 flex items-center gap-2">
                     <i class="fas fa-building text-xs"></i>
                    ${list.results[5].launch_service_provider.name}
                   </p>
                 </div>
                 <div class="space-y-2 mb-4">
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-calendar text-slate-500 w-4"></i>
                     <span class="text-slate-300">${new Date(
                       list.results[5].net
                     ).toLocaleDateString("en-US", {
                       month: "short",
                       day: "numeric",
                       year: "numeric",
                     })}</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-clock text-slate-500 w-4"></i>
                     <span class="text-slate-300">${new Date(
                       list.results[5].net
                     ).toLocaleTimeString("en-US", {
                       hour: "2-digit",
                       minute: "2-digit",
                       hour12: true,
                       timeZone: "UTC",
                     })} UTC</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-rocket text-slate-500 w-4"></i>
                     <span class="text-slate-300">${
                       list.results[5].rocket.configuration.name
                     }</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                   <span class="text-slate-300 line-clamp-1">${
                     list.results[5].pad.location.name
                   }</span>

                   </div>
                 </div>
                 <div
                   class="flex items-center gap-2 pt-4 border-t border-slate-700"
                 >
                   <button
                     class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                   >
                     Details
                   </button>
                   <button
                     class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                   >
                     <i class="far fa-heart"></i>
                   </button>
                 </div>
               </div>
             </div>
             <!-- STATIC LAUNCH CARD 6 -->
             <div
               class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
              >
               <div
                 class="relative h-48 bg-slate-900/50 flex items-center overflow-hidden justify-center"
               >
                  <img src="/assets/images/launch-placeholder.png " class="launch-img" />
                 <div class="absolute top-3 right-3">
                   <span
                     class="px-3 py-1 bg-blue-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                   >
                     TBD
                   </span>
                 </div>
               </div>
               <div class="p-5">
                 <div class="mb-3">
                   <h4
                     class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                   >
                      ${list.results[6].name}
                   </h4>
                   <p class="text-sm text-slate-400 flex items-center gap-2">
                     <i class="fas fa-building text-xs"></i>
                    ${list.results[6].launch_service_provider.name}
                   </p>
                 </div>
                 <div class="space-y-2 mb-4">
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-calendar text-slate-500 w-4"></i>
                     <span class="text-slate-300">${new Date(
                       list.results[6].net
                     ).toLocaleDateString("en-US", {
                       month: "short",
                       day: "numeric",
                       year: "numeric",
                     })}</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-clock text-slate-500 w-4"></i>
                     <span class="text-slate-300">${new Date(
                       list.results[6].net
                     ).toLocaleTimeString("en-US", {
                       hour: "2-digit",
                       minute: "2-digit",
                       hour12: true,
                       timeZone: "UTC",
                     })} UTC</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-rocket text-slate-500 w-4"></i>
                     <span class="text-slate-300">${
                       list.results[6].rocket.configuration.name
                     }</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                   <span class="text-slate-300 line-clamp-1">${
                     list.results[6].pad.location.name
                   }</span>

                   </div>
                 </div>
                 <div
                   class="flex items-center gap-2 pt-4 border-t border-slate-700"
                 >
                   <button
                     class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                   >
                     Details
                   </button>
                   <button
                     class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                   >
                     <i class="far fa-heart"></i>
                   </button>
                 </div>
               </div>
             </div>
             <!-- STATIC LAUNCH CARD 7 -->
             <div
               class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
             >
               <div
                 class="relative h-48 bg-slate-900/50 flex items-center overflow-hidden justify-center"
               >
                  <img src="${
                    list.results[7].image?.image_url ||
                    "/assets/images/launch-placeholder.png"
                  }" class="launch-img"/>
                 <div class="absolute top-3 right-3">
                   <span
                     class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                   >
                     Go
                   </span>
                 </div>
               </div>
               <div class="p-5">
                 <div class="mb-3">
                   <h4
                     class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                   >
                      ${list.results[7].name}
                   </h4>
                   <p class="text-sm text-slate-400 flex items-center gap-2">
                     <i class="fas fa-building text-xs"></i>
                     ${list.results[7].launch_service_provider.name}
                   </p>
                 </div>
                 <div class="space-y-2 mb-4">
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-calendar text-slate-500 w-4"></i>
                     <span class="text-slate-300">${new Date(
                       list.results[7].net
                     ).toLocaleDateString("en-US", {
                       month: "short",
                       day: "numeric",
                       year: "numeric",
                     })}</span>

                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-clock text-slate-500 w-4"></i>
                     <span class="text-slate-300">${new Date(
                       list.results[7].net
                     ).toLocaleTimeString("en-US", {
                       hour: "2-digit",
                       minute: "2-digit",
                       hour12: true,
                       timeZone: "UTC",
                     })} UTC</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-rocket text-slate-500 w-4"></i>
                     <span class="text-slate-300">${
                       list.results[7].rocket.configuration.name
                     }</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                     <span class="text-slate-300 line-clamp-1">${
                       list.results[7].pad.location.name
                     }</span>
                   </div>
                 </div>
                 <div
                   class="flex items-center gap-2 pt-4 border-t border-slate-700"
                 >
                   <button
                     class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                   >
                     Details
                   </button>
                   <button
                     class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                   >
                     <i class="far fa-heart"></i>
                   </button>
                 </div>
               </div>
             </div>
             <!-- STATIC LAUNCH CARD 8 -->
             <div
               class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
              >
               <div
                 class="relative h-48 bg-slate-900/50 flex items-center overflow-hidden justify-center"
               >
                  <img src="/assets/images/launch-placeholder.png " class="launch-img" />
                 <div class="absolute top-3 right-3">
                   <span
                     class="px-3 py-1 bg-blue-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                   >
                     TBD
                   </span>
                 </div>
               </div>
               <div class="p-5">
                 <div class="mb-3">
                   <h4
                     class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                   >
                      ${list.results[8].name}
                   </h4>
                   <p class="text-sm text-slate-400 flex items-center gap-2">
                     <i class="fas fa-building text-xs"></i>
                    ${list.results[8].launch_service_provider.name}
                   </p>
                 </div>
                 <div class="space-y-2 mb-4">
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-calendar text-slate-500 w-4"></i>
                     <span class="text-slate-300">${new Date(
                       list.results[8].net
                     ).toLocaleDateString("en-US", {
                       month: "short",
                       day: "numeric",
                       year: "numeric",
                     })}</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-clock text-slate-500 w-4"></i>
                     <span class="text-slate-300">${new Date(
                       list.results[8].net
                     ).toLocaleTimeString("en-US", {
                       hour: "2-digit",
                       minute: "2-digit",
                       hour12: true,
                       timeZone: "UTC",
                     })} UTC</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-rocket text-slate-500 w-4"></i>
                     <span class="text-slate-300">${
                       list.results[8].rocket.configuration.name
                     }</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                   <span class="text-slate-300 line-clamp-1">${
                     list.results[8].pad.location.name
                   }</span>

                   </div>
                 </div>
                 <div
                   class="flex items-center gap-2 pt-4 border-t border-slate-700"
                 >
                   <button
                     class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                   >
                     Details
                   </button>
                   <button
                     class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                   >
                     <i class="far fa-heart"></i>
                   </button>
                 </div>
               </div>
             </div>
             <!-- STATIC LAUNCH CARD 9 -->
             <div
               class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
              >
               <div
                 class="relative h-48 bg-slate-900/50 flex items-center overflow-hidden justify-center"
               >
                  <img src="/assets/images/launch-placeholder.png " class="launch-img" />
                 <div class="absolute top-3 right-3">
                   <span
                     class="px-3 py-1 bg-blue-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                   >
                     TBD
                   </span>
                 </div>
               </div>
               <div class="p-5">
                 <div class="mb-3">
                   <h4
                     class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                   >
                      ${list.results[9].name}
                   </h4>
                   <p class="text-sm text-slate-400 flex items-center gap-2">
                     <i class="fas fa-building text-xs"></i>
                    ${list.results[9].launch_service_provider.name}
                   </p>
                 </div>
                 <div class="space-y-2 mb-4">
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-calendar text-slate-500 w-4"></i>
                     <span class="text-slate-300">${new Date(
                       list.results[9].net
                     ).toLocaleDateString("en-US", {
                       month: "short",
                       day: "numeric",
                       year: "numeric",
                     })}</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-clock text-slate-500 w-4"></i>
                     <span class="text-slate-300">${new Date(
                       list.results[9].net
                     ).toLocaleTimeString("en-US", {
                       hour: "2-digit",
                       minute: "2-digit",
                       hour12: true,
                       timeZone: "UTC",
                     })} UTC</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-rocket text-slate-500 w-4"></i>
                     <span class="text-slate-300">${
                       list.results[9].rocket.configuration.name
                     }</span>
                   </div>
                   <div class="flex items-center gap-2 text-sm">
                     <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                   <span class="text-slate-300 line-clamp-1">${
                     list.results[9].pad.location.name
                   }</span>

                   </div>
                 </div>
                 <div
                   class="flex items-center gap-2 pt-4 border-t border-slate-700"
                 >
                   <button
                     class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                   >
                     Details
                   </button>
                   <button
                     class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                   >
                     <i class="far fa-heart"></i>
                   </button>
                 </div>
               </div>
             </div>
           </div>
         </div>
    
     `;
  document.querySelector("#launches").innerHTML = cartona;
}

// var launchesSection = document.getElementById("launches");

launchesSection.addEventListener("mouseover", function (e) {
  if (e.target.classList.contains("launch-img")) {
    e.target.style.transition = "transform 0.4s ease";
    e.target.style.transform = "scale(1.5)";
  }
});

launchesSection.addEventListener("mouseout", function (e) {
  if (e.target.classList.contains("launch-img")) {
    e.target.style.transform = "scale(1)";
  }
});

//  var planets = document.querySelector("#planets");
//  var todayinspace = document.querySelector("#today-in-space");
//  var launches = document.querySelector("#launches");
//  var tt = document.querySelector(".tt");
//  var ll = document.querySelector(".ll");
//  var pp = document.querySelector(".pp");

//  tt.addEventListener("click", function () {
//    launches.classList.add("hidden");
//    planets.classList.add("hidden");
//  });
//  ll.addEventListener("click", function () {
//    todayinspace.classList.add("hidden");
//    planets.classList.add("hidden");
//  });
//  pp.addEventListener("click", function () {
//    todayinspace.classList.add("hidden");
//    launches.classList.add("hidden");
//  });
//  document.addEventListener("DOMContentLoaded", function () {
//    var navLinks = document.querySelectorAll(".nav-link");
//    var sections = document.querySelectorAll(".app-section");

//    navLinks.forEach(function (link) {
//      link.addEventListener("click", function (e) {
//        e.preventDefault();

//        var targetSection = this.getAttribute("list-section");

//         hide all sections
//        sections.forEach(function (section) {
//          section.classList.add("hidden");
//        });

//        // show target section
// //       document
// //         .querySelector(`.app-section[data-section="${targetSection}"]`)
// //         .classList.remove("hidden");

// //       // remove active style from all links
// //       navLinks.forEach(function (l) {
// //         l.classList.remove("bg-blue-500/10", "text-blue-400");
// //         l.classList.add("text-slate-300");
// //       });

// //       // add active style to current link
// //       this.classList.add("bg-blue-500/10", "text-blue-400");
// //       this.classList.remove("text-slate-300");
// //     });
// //   });
// // });
