// Simple text splitter utility to replace GSAP SplitText
export class TextSplitter {
  chars: Element[] = [];
  words: Element[] = [];
  lines: Element[] = [];
  elements: Element[] = [];
  selector: string | Function;
  private originalHTML: Map<Element, string> = new Map();
  private labelled: Element[] = [];

  constructor(target: string | Element | NodeListOf<Element> | Element[], vars?: { type?: string; linesClass?: string }) {
    const type = vars?.type || "chars,words,lines";
    const linesClass = vars?.linesClass || "split-line";

    // Get elements
    let elements: Element[] = [];
    if (typeof target === "string") {
      elements = Array.from(document.querySelectorAll(target));
    } else if (target instanceof NodeList) {
      elements = Array.from(target);
    } else if (Array.isArray(target)) {
      elements = target;
    } else {
      elements = [target];
    }

    this.selector = typeof target === "string" ? target : "";
    this.elements = elements;

    elements.forEach((element) => {
      // Store original HTML for revert
      this.originalHTML.set(element, element.innerHTML);

      // Accessibilite : un titre decoupe lettre par lettre est annonce lettre
      // par lettre. On donne le texte complet au titre et on cache les
      // lettres animees aux lecteurs d'ecran.
      const fullText = (element.textContent || "").replace(/\s+/g, " ").trim();
      const isHeading = /^H[1-6]$/.test(element.tagName);
      if (type.includes("chars") && isHeading && fullText) {
        element.setAttribute("aria-label", fullText);
        this.labelled.push(element);
      }

      if (type.includes("chars") && type.includes("words")) {
        // Split into words first, then chars
        this.splitWords(element);
        this.splitCharsFromWords(element);
      } else if (type.includes("chars")) {
        this.splitChars(element);
      } else if (type.includes("words")) {
        this.splitWords(element);
      }

      if (type.includes("lines")) {
        this.splitLines(element, linesClass);
      }
    });
  }

  private splitChars(element: Element) {
    const text = element.textContent || "";
    const chars = text.split("");
    
    element.innerHTML = chars
      .map((char) => {
        if (char === " ") {
          return '<span class="split-char" aria-hidden="true"> </span>';
        }
        if (char === "\n") {
          return "<br>";
        }
        return `<span class="split-char" aria-hidden="true">${char}</span>`;
      })
      .join("");

    this.chars.push(...Array.from(element.querySelectorAll(".split-char")));
  }

  private splitWords(element: Element) {
    const text = element.textContent || "";
    const words = text.split(/(\s+)/);

    element.innerHTML = words
      .map((word) => {
        if (word.trim().length === 0) {
          return word; // Preserve whitespace
        }
        return `<span class="split-word">${word}</span>`;
      })
      .join("");

    this.words.push(...Array.from(element.querySelectorAll(".split-word")));
  }

  private splitCharsFromWords(element: Element) {
    const words = element.querySelectorAll(".split-word");
    words.forEach((word) => {
      const text = word.textContent || "";
      const chars = text.split("");
      word.innerHTML = chars
        .map((char) => `<span class="split-char" aria-hidden="true">${char}</span>`)
        .join("");
      this.chars.push(...Array.from(word.querySelectorAll(".split-char")));
    });
  }

  private splitLines(element: Element, linesClass: string) {
    // Mesure immediate, avant l'animation, et avec offsetTop qui ignore les
    // decalages de GSAP : mesurees une image plus tard, les premieres lettres
    // avaient deja bouge et chacune etait prise pour une ligne.
    const items = element.querySelectorAll(".split-word, .split-char");
    if (items.length === 0) return;

    let currentLine: Element[] = [];
    const lines: Element[][] = [];
    let currentTop: number | null = null;

    items.forEach((item) => {
      const top = (item as HTMLElement).offsetTop;
      if (currentTop === null) {
        currentTop = top;
      }

      if (Math.abs(top - currentTop) > 5) {
        // New line
        if (currentLine.length > 0) {
          lines.push([...currentLine]);
        }
        currentLine = [item];
        currentTop = top;
      } else {
        currentLine.push(item);
      }
    });

    if (currentLine.length > 0) {
      lines.push(currentLine);
    }

    // Wrap lines
    lines.forEach((line) => {
      if (line.length === 0) return;
      const lineWrapper = document.createElement("span");
      lineWrapper.className = linesClass;
      lineWrapper.style.display = "block";
      const firstItem = line[0];
      firstItem.parentNode?.insertBefore(lineWrapper, firstItem);
      line.forEach((item, index) => {
        // L'espace qui suit le mot est deplace avec lui : sans cela, le texte
        // copie (ou lu par Google) collait les mots entre eux.
        const next = item.nextSibling;
        if (item.parentNode === lineWrapper.parentNode) {
          lineWrapper.appendChild(item);
          if (
            index < line.length - 1 &&
            next &&
            next.nodeType === Node.TEXT_NODE &&
            !(next.textContent || "").trim()
          ) {
            lineWrapper.appendChild(next);
          }
        }
      });
    });

    this.lines.push(...Array.from(element.querySelectorAll(`.${linesClass}`)));
  }

  revert() {
    this.elements.forEach((element) => {
      const original = this.originalHTML.get(element);
      if (original !== undefined) {
        element.innerHTML = original;
      }
    });
    this.labelled.forEach((element) => element.removeAttribute("aria-label"));
    this.labelled = [];
    this.chars = [];
    this.words = [];
    this.lines = [];
    this.originalHTML.clear();
  }
}

