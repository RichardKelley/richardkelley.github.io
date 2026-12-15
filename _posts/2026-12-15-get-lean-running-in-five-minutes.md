---
title: "Get Lean running on your machine in 5 minutes or less"
date: 2026-12-15 00:00:00 -0500
code_boxes: true
description: "Install Lean 4 on Windows with VS Code, prove that 1 = 1, and run your first Hello, world! program from PowerShell."
---

In September 2026, a team of AI agents at [OpenAI proved](https://openai.com/index/navier-stokes-solution/){:target="_blank" rel="noopener"} that a solution to the three-dimensional Navier–Stokes equations can develop a singularity in finite time. In their example, the fluid starts at rest, a smooth external force sets it in motion, and its speed grows without bound. The question had been open for more than 90 years. The team formalized the proof in Lean.

Two months later, Levent Alpöge [released a proof](https://alpo.ge/remark.pdf){:target="_blank" rel="noopener"} of the 167-year-old Riemann hypothesis. He developed the argument with Anthropic’s Claude, and together they formalized it in Lean.

The Clay Mathematics Institute [lists both problems as active](https://www.claymath.org/millennium-problems/){:target="_blank" rel="noopener"} and four other Millennium Prize Problems as unsolved. With thousands of open questions across mathematics, you wouldn’t be wrong to suspect we’re entering a new age of AI-assisted, Lean-verified problem solving.

So *how can I learn Lean?* As Kernighan and Ritchie wrote nearly half a century ago, “The only way to learn a new programming language is by writing programs in it.” You can start with a proof that `1 = 1` and a program that prints “Hello, world!”

Watch the video, read on for a quick tour of Lean, or [jump straight to the Windows setup](#getting-lean-onto-a-fresh-machine).

<iframe
  src="https://www.youtube-nocookie.com/embed/1VpODiya290"
  title="Get Lean running on your machine in 5 minutes or less!"
  width="1280" height="720"
  style="display: block; width: 90%; margin-inline: auto; height: auto; aspect-ratio: 16 / 9; border: 0;"
  referrerpolicy="strict-origin-when-cross-origin"
  allow="encrypted-media; picture-in-picture; fullscreen"
  allowfullscreen></iframe>

## Lean is a programming language

Lean is both a _programming language_ and a _proof assistant_. You can write a program and prove a theorem in the same project. The next few examples are a preview of the project you’ll create in Visual Studio Code (VS Code), so you don’t need to type anything yet.

**Elan** manages Lean toolchains. A toolchain includes the Lean compiler and a build tool called Lake. For example, here’s how you’d install the toolchain for Lean 4.36.0.

<figure class="code-example" markdown="1">
<figcaption>Shell</figcaption>

```sh
elan toolchain install 4.36.0
```
</figure>

**Lake** also manages your project’s dependencies. When you run `lake build` in a project folder, Lake calls Lean to check and compile your code.

Finally, [**Reservoir**](https://reservoir.lean-lang.org/){:target="_blank" rel="noopener"} is Lean’s package registry. Like Python’s PyPI, it’s a place to look up packages.

### Inside a Lake project

You can create a project called `HelloWorld` from the command line with Lake. Later, you’ll do the same thing from VS Code.

<figure class="code-example" markdown="1">
<figcaption>Shell</figcaption>

```sh
lake new HelloWorld
```
</figure>

Here are the six files to look for in the new project.

<figure class="code-example" markdown="1">
<figcaption>Project structure</figcaption>

```text
HelloWorld
├── HelloWorld
│   └── Basic.lean
├── HelloWorld.lean
├── Main.lean
├── README.md
├── lakefile.toml
└── lean-toolchain
```
</figure>

Elan reads `lean-toolchain` to find the version this project uses. `lakefile.toml` tells Lake what to build. By default, you get both a library and an executable. You’ll find the executable’s name in the `[[lean_exe]]` section of `lakefile.toml`.

<figure class="code-example" markdown="1">
<figcaption>Config · lakefile.toml</figcaption>

```toml
[[lean_exe]]
name = "helloworld"
root = "Main"
```
</figure>

The README is for humans and their agents. The three `.lean` files contain your source code. The line `root = "Main"` tells Lake to look in `Main.lean` for the function called `main`. Here’s the starter program.

<figure class="code-example" markdown="1">
<figcaption>Lean · Main.lean</figcaption>

```lean
import HelloWorld

def main : IO Unit :=
  IO.println s!"Hello, {hello}!"
```
</figure>

But where does it get the word “world”? The `s!` before the opening quote tells Lean to fill in `{hello}` with the value of `hello`. Follow the imports from `Main.lean` through `HelloWorld.lean` to `HelloWorld/Basic.lean` and you’ll find its definition.

<figure class="code-example" markdown="1">
<figcaption>Lean · HelloWorld/Basic.lean</figcaption>

```lean
def hello := "world"
```
</figure>

### A first theorem

You can state and prove a theorem in any Lean file. For your first theorem, give the claim `1 = 1` the name `one_is_one`.

<figure class="code-example" markdown="1">
<figcaption>Lean · HelloWorld/Basic.lean</figcaption>

```lean
theorem one_is_one : 1 = 1 := by
  rfl
```
</figure>

The statement you want to prove comes after the colon. The proof begins with `by`. Here it takes just one _tactic_, `rfl`, short for reflexivity. It works because both sides of the equation are the same.

### A first program

There’s a simpler way to print “Hello, world!” You can give `IO.println` the whole greeting in one string. Then you don’t need to import `HelloWorld`.

<figure class="code-example" markdown="1">
<figcaption>Lean · Main.lean</figcaption>

```lean
def main : IO Unit :=
  IO.println "Hello, world!"
```
</figure>

When you run the program, `IO.println` prints the greeting followed by a newline.

## Getting Lean onto a fresh machine

To see how much you can do in five minutes, I timed the setup on a clean Windows machine. Your time will depend in part on your download speed. If you already have VS Code, open it and skip to **Install the Lean extension**.

### Install Visual Studio Code

[Download Visual Studio Code](https://code.visualstudio.com/download){:target="_blank" rel="noopener"} for Windows and open the installer. Accept the license and leave **Add to PATH** checked so you can open VS Code from the command line. You can skip the optional Copilot command. Click **Install**, then **Finish**. If VS Code doesn’t open automatically, launch it from the Start menu.

If you prefer another editor, such as Emacs, you can [install Elan manually](https://lean-lang.org/install/manual/){:target="_blank" rel="noopener"}. Run `elan default stable` to select the stable toolchain, then `lean --version` to check which version you’re running. The steps below use VS Code.

### Install the Lean extension

Open **Extensions** on the left and search for `Lean`. Choose **Lean 4**, published by **leanprover**, and click **Install**. This extension lets you put your cursor inside a proof to see what you still need to prove.

If the setup guide doesn’t open, press **Ctrl+N** to open a blank file. Click the **∀** symbol in the upper right and choose **Documentation** → **Show Setup Guide**.

In the guide, select **Install Lean** and follow the prompts to install Elan and Git. If asked how to handle projects that need a different version of Lean, you can let Elan install it automatically.

### Create the HelloWorld project

In the setup guide, choose **Set Up Lean 4 Project**. If you already ran `lake new HelloWorld`, click **Open an existing local project** and select that folder.

Otherwise, click **Create a new standalone project**. Choose a location on your computer, name the folder `HelloWorld`, and click **Create Project Folder**.

Watch the notification in the lower right. Elan downloads the stable toolchain if you don’t already have it, and Lake builds the starter project. Click the notification for details in the **Output** panel.

Why keep track of the toolchain for each project? Suppose a friend sends you a proof. Even if you open the project a year later, the `lean-toolchain` file tells Elan which version of Lean your friend used. You can check the proof with the same tools.

When the build finishes, open the `HelloWorld` project in VS Code if prompted. If VS Code opens in **Restricted Mode**, click **Manage** and trust the project folder you just created.

### Check the theorem in VS Code

In the Explorer, expand the inner `HelloWorld` folder and open `Basic.lean`. The starter program still uses `hello`, so leave its definition in place. On a new line below it, add this theorem and its proof.

<figure class="code-example" markdown="1">
<figcaption>Lean · HelloWorld/Basic.lean</figcaption>

```lean
theorem one_is_one : 1 = 1 := by rfl
```
</figure>

Put your cursor just after `by`. In the **Lean InfoView** pane, you should see `⊢ 1 = 1`. The `⊢` points to the goal you still have to prove. Now move the cursor just after `rfl`. When you see **No goals** and no errors, Lean has checked your proof. Save the file.

### Write the greeting in Main.lean

Open `Main.lean` at the top level of the project. Replace its entire contents, including `import HelloWorld`, with the program below and save the file.

<figure class="code-example" markdown="1">
<figcaption>Lean · Main.lean</figcaption>

```lean
def main : IO Unit :=
  IO.println "Hello, world!"
```
</figure>

### Run the program in PowerShell

In VS Code, choose **Terminal** → **New Terminal**. If you don’t see a PowerShell prompt, select **PowerShell** from the menu next to the **+** button. The terminal should open in the outer `HelloWorld` folder, the one containing `lakefile.toml`. Run this command there.

<figure class="code-example" markdown="1">
<figcaption>PowerShell</figcaption>

```powershell
lake exe helloworld
```
</figure>

Notice that `helloworld` is lowercase. That’s the executable name in `lakefile.toml`. Lake builds the program if necessary and then runs it. After any build messages, you’ll see your greeting.

<figure class="code-example" markdown="1">
<figcaption>Output</figcaption>

```text
Hello, world!
```
</figure>

## Where to go next

You can find more videos about Lean, logic, and math on my [YouTube channel](https://www.youtube.com/@richard-kelley){:target="_blank" rel="noopener"}.

If you want to learn more, check out the free resources on [lean-lang.org/learn](https://lean-lang.org/learn/){:target="_blank" rel="noopener"}. For math, try [*Theorem Proving in Lean 4*](https://lean-lang.org/theorem_proving_in_lean4/){:target="_blank" rel="noopener"} or [*Mathematics in Lean*](https://leanprover-community.github.io/mathematics_in_lean/){:target="_blank" rel="noopener"}. For programming, try [*Functional Programming in Lean*](https://lean-lang.org/functional_programming_in_lean/){:target="_blank" rel="noopener"}.
