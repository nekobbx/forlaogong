const modal = document.getElementById("letterModal");
const letterText = document.getElementById("letterText");
const letterPhotos = document.getElementById("letterPhotos");
const closeLetter = document.getElementById("closeLetter");
const envelopeHero = document.getElementById("envelopeHero");
const heroStamp = document.getElementById("heroStamp");
const letterSheet = document.getElementById("letterSheet");

const letters = {
  1: {
    text: `我们第一次见面,我也没想到我们会有那么多故事。
那天在Chinahouse，我们聊了好多好多，聊到很开心
那天其实我约了和父母一起吃晚餐可是为了你我跟他们延迟了
还和你一起去酒吧喝酒，又聊了好多
又刚好我们隔天都要去KL，还约了在KL再出来
你要回家的时候，第一次亲了你 🙈
隔天早上竟然接到你的电话说要一起去KL，我那时候刚刚睡醒
我还在很蒙的状态，马上答应你了哈哈
到了KL跟你一起去rooftop bar喝酒,拍了我们第一张照片。
我真的很喜欢很喜欢这张照片,虽然我在这张照片不美。`,
    photos: ["photos/letter1-1.jpg", "photos/letter1-2.jpg"]
  },
  2: {
    text: `当你去英国了之后，我也不知道为什么很期待你打来跟你讲话
每次手机出现你的名字的时候我都很开心，很快就接了你的电话
我也不知道为什么每次可以和你聊那么多话
每一次聊都聊很多很久，有一次还聊到我没有睡觉直接去上班
虽然累可是很开心`,
    photos: ["photos/letter2-1.jpg"]
  },
  3: {
    text: `10月的某一天你忽然约我去香港，我心里其实真的真的很想去，因为可以见到你
还记得买机票的时候在跟你讲这电话，当成功买机票后，我说 “see you in Hong Kong”
我真的超级兴奋！我第一次这样诶
而且又是我生日过后，我就当作我送自己最好的生日礼物，就是去见你
然后我生日那天，你也打电话给我祝我生日快乐，我真的超级开心哈哈哈
你竟然记得我生日，还特地我这里12点过后打来，做第一个祝我生日快乐的人
还有你送我的熊熊! 和我最喜欢的mint chocolate! 好爱你!!!!`,
    photos: ["photos/letter3-1.jpg"]
  },
  4: {
    text: `那天早上要飞去香港的时候，心里真的很兴奋因为可以见到你了
只飞了4小时就到了香港，在香港机场要跟你见面的时候我真的很紧张
但是见到你的时候真的好开心可以见到你真人了
在香港有好多小小的瞬间我都记得，每次想起都甜甜的
你牵起我的手的时候，一起排长队可是有你在身边就好的时候，
一起去吃东西的时候，一起去看海的时候，一起在山上看夜景的时候，
一起搭地铁，一起去看夕阳的时候...
然后我们在香港在一起了 💖
在一起前我也拍了好多好多我们一起的照片，因为我知道这会是很美好的回忆
你知道的，我觉得其实去哪里不重要，最重要的是和你一起去。`,
    photos: [
      "photos/IMG_9306 2.jpg",
      "photos/IMG_9331 2.jpg",
      "photos/IMG_9388 2.jpg",
      "photos/IMG_9594 2.jpg"
    ]
  },
  5: {
    text: `在香港我最喜欢的瞬间就是一起在山上，你抱着我看夜景的时候，感觉和你去看最美的风景都很浪漫。好想要把时间停下来。那时候真的像做梦一样完美。

还有我们从香港回家之前那一天我们去看夕阳的时候。还记得为什么我们去看夕阳吗？因为你说，有好多事情想要和你一起去做，比如看夕阳，然后我们就去看夕阳了。

老公，我也是，我也是有好多好多事情想和你一起做，好多好多地方想和你一起去。想要跟你一起去每个地方的rooftop bar一起喝酒拍美美的照片。`,
    photos: [
      "photos/IMG_9478 2.jpg",
      "photos/IMG_9495 2.jpg",
      "photos/IMG_9512 2.jpg",
      "photos/IMG_9519 2.jpg",
      "photos/IMG_9540 2.jpg",
      "photos/IMG_9571 2.jpg",
      "photos/IMG_9582 2.jpg",
      "photos/IMG_9584 2.jpg",
      "photos/IMG_9592 2.jpg"
    ]
  },
  6: {
    text: `2026年第一次飞就是为了去找你！在一起后2个月终于可以见到你了！
一早在家里要去机场的时候就已经开始期待，幸好在土耳其转机才一下子罢了就可以见到你了！

到了你那边的机场，出来的时候看不到你我就站在旁边等你
见到你后，我其实有点后悔没有给你一个大大的抱抱
可能因为太久没见你了 🙁
不过没关系，终于可以有一个星期多可以和你一起相处！`,
    photos: ["photos/IMG_1809.jpg", "photos/IMG_1805.jpg"]
  },
  7: {
    text: `在英国和你一起的一个星期多，我都好开心
我们一起去supermaket手牵手买日常用品和煮东西要用的材料还有买酒回家喝
我们一起煮东西吃，煮东西的时候一起听音乐跳舞
帮你整理你的家，或者什么都没做待在家里和你抱抱我都觉得好幸福，因为就像我说过的，不管去哪里都好只要跟你我都觉得很幸福。
那一个星期真的觉得好像真的和你住一起的感觉，真的不想回我自己的家，想和你一起回我们的家。

还有就是，真的好喜欢煮东西给你吃的时候，我也觉得好幸福，答应你我过后会学更多好吃的然后煮给你吃！也谢谢你不嫌弃我那时候的厨艺。`,
    photos: [
      "photos/IMG_1868.jpg",
      "photos/IMG_1878.jpg",
      "photos/IMG_1882.jpg",
      "photos/IMG_1888.jpg",
      "photos/IMG_1938.jpg",
      "photos/IMG_2533.jpg",
      "photos/IMG_5417.jpg"
    ]
  },
  8: {
    text: `那时候我们去Endinburgh，Glasgow和Manchester也算我们的小旅行吧，谢谢你开车那么长的路途，辛苦你了老公💖
那几天我们去了很多很美的地方，看了很美的风景，也拍了好多照片，也收集了更多美好的回忆
每一天我都希望时间过得慢一点，最好时间可以停住，那样我就可以一直和你一起了。

那几天出去旅行我拍了好多好多的照片和影片，尤其是我最喜欢那几个和你一个抱抱亲亲的影片🥹因为就是最喜欢跟你一起抱抱

当我要回来马来西亚的时候，在去机场的路上，我都一直看你，看你牵着我的手，看你不舍的的表情，我也很舍不得。我好希望回到刚来找你的那天... 一直珍惜着最后可以看你的时候，可以牵着你的时候，可以抱你的时候...

我真的不想回去，不想离开你...

不过没关系，每一次的分离就代表又下一次的见面，很快又会再见到了！希望再次见面可以久一点，去更多新的地方，留下更多回忆。

有好多地方想和你一起去，好多事情想和你一起做

我真的很爱很爱你呀 老公💖
最爱你了💖

Love you to the moon and back
See you when I see you, and i believe the day when i see you again will come very soon.`,
    photos: [
      "photos/IMG_2004.jpg",
      "photos/IMG_2006.jpg",
      "photos/IMG_2008.jpg",
      "photos/IMG_2017.jpg",
      "photos/IMG_2039.jpg",
      "photos/IMG_2325.jpg",
      "photos/IMG_2444.jpg",
      "photos/IMG_2448.jpg",
      "photos/IMG_2643.jpg",
      "photos/IMG_2679.jpg",
      "photos/IMG_5765.jpg"
    ]
  }
};

function openLetter(number, sourceBtn) {
  const letter = letters[number];
  if (!letter) return;

  const rect = sourceBtn.getBoundingClientRect();
  const targetWidth = Math.min(1120, window.innerWidth * 0.995);
  const targetHeight = Math.min(760, window.innerHeight * 0.9);

  letterText.textContent = letter.text;
  letterPhotos.innerHTML = "";
  letterPhotos.classList.toggle("two-by-two", String(number) === "4");
  letterPhotos.classList.toggle("single-photo", letter.photos.length === 1);
  letterPhotos.classList.toggle("big-photos", String(number) === "2" || String(number) === "3");
  heroStamp.textContent = "×";

  letter.photos.forEach((src, index) => {
    const figure = document.createElement("figure");
    figure.className = "polaroid";
    figure.style.setProperty("--tilt", `${(index % 2 === 0 ? -1 : 1) * (4 + index * 2)}deg`);

    const img = document.createElement("img");
    img.src = src;
    img.alt = `Photo ${index + 1} for letter ${number}`;

    figure.appendChild(img);
    letterPhotos.appendChild(figure);
  });

  envelopeHero.classList.remove("open");
  envelopeHero.classList.remove("reveal");
  envelopeHero.style.left = `${rect.left}px`;
  envelopeHero.style.top = `${rect.top}px`;
  envelopeHero.style.width = `${rect.width}px`;
  envelopeHero.style.height = `${rect.height}px`;
  envelopeHero.style.transform = "translate(0, 0) scale(1)";

  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");

  window.requestAnimationFrame(() => {
    envelopeHero.style.left = `${(window.innerWidth - targetWidth) / 2}px`;
    envelopeHero.style.top = `${(window.innerHeight - targetHeight) / 2}px`;
    envelopeHero.style.width = `${targetWidth}px`;
    envelopeHero.style.height = `${targetHeight}px`;

    window.setTimeout(() => {
      envelopeHero.classList.add("open");
    }, 320);

    window.setTimeout(() => {
      envelopeHero.classList.add("reveal");
    }, 900);
  });
}

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  envelopeHero.classList.remove("open");
}

Array.from(document.querySelectorAll(".envelope")).forEach((btn) => {
  btn.addEventListener("click", () => {
    openLetter(btn.dataset.letter, btn);
  });
});

closeLetter.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

letterSheet.addEventListener("click", closeModal);
heroStamp.addEventListener("click", (event) => {
  event.stopPropagation();
  closeModal();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});
