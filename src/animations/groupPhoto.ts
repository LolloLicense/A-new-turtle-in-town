import characters from "../data/characters.json";

interface Character {
  id: string;
  nickname: string;
  role: string;
  vibe: string;
}

export function initGroupPhotoInfo(): void {
  const characterData = characters as Character[];
  const characterTags =
    document.querySelectorAll<HTMLButtonElement>(".characterTag");
  const characterNickname = document.querySelector<HTMLElement>(
    ".characterInfoNickname",
  );
  const characterRole =
    document.querySelector<HTMLElement>(".characterInfoRole");
  const characterVibe =
    document.querySelector<HTMLElement>(".characterInfoVibe");

  if (
    characterNickname === null ||
    characterRole === null ||
    characterVibe === null
  ) {
    return;
  }

  const nicknameOutput = characterNickname;
  const roleOutput = characterRole;
  const vibeOutput = characterVibe;

  function showCharacterInfo(selectedTag: HTMLButtonElement): void {
    const characterId = selectedTag.dataset.characterId;

    if (characterId === undefined) {
      return;
    }

    const selectedCharacter = characterData.find((character) => {
      return character.id === characterId;
    });

    if (selectedCharacter === undefined) {
      return;
    }

    nicknameOutput.textContent = selectedCharacter.nickname;
    roleOutput.textContent = selectedCharacter.role;
    vibeOutput.textContent = selectedCharacter.vibe;

    characterTags.forEach((tag) => {
      tag.classList.remove("isActive");
    });

    selectedTag.classList.add("isActive");
  }
  characterTags.forEach((tag) => {
    tag.addEventListener("click", () => {
      showCharacterInfo(tag);
    });
  });
}
