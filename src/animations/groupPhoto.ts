import characters from "../data/characters.json";

interface Character {
  id: string;
  nickname: string;
  role: string;
  vibe: string;
}

/**
 * Connects the group photo name tags to character data from JSON.
 *
 * 1. Imports the character data.
 * 2. Finds all clickable character name tags in the group photo.
 * 3. Finds the output elements for nickname, role and vibe.
 * 4. When a name tag is clicked: reads its `data-character-id`.
 * 5. Finds the matching character in the JSON data.
 * 6. Updates the character info panel with nickname, role and vibe.
 * 7. Adds an active state to the selected name tag.
 */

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
