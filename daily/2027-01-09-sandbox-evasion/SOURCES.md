# Sources — Sandbox : c'est quoi, comment un agent en sort (vidéo intemporelle, sortie prévue le 09/01/2027)

## Pourquoi ce sujet
- Demande de Furax (vidéos d'avance). Angle différent de `queue/04-sandbox` (publiée en décembre) : les trois façons concrètes d'en sortir, avec des sources primaires.

## Faits vérifiés (lus le 02/01/2027)
- Claude Code, « Bash sandboxing overview » : « A sandbox is a set of limits that your operating system puts on a running program » ; « Bash sandboxing isn't a security boundary. Anyone who can choose the commands Claude runs, for example through a malicious repository, can get around it. One way is to have Claude rerun a command outside the sandbox. » ; conseille un conteneur ou une machine virtuelle.
- OWASP Docker Security Cheat Sheet : « containers share the host's kernel » ; « Standard Linux containers share the host kernel, so a kernel vulnerability or container escape can expose the host and every other container on it » ; RULE #1 socket Docker : « Giving someone access to it is equivalent to giving unrestricted root access to your host » ; « --privileged flag - this will add ALL Linux kernel capabilities to the container ».
- CVE-2019-5736 (fiche CVE, API cveawg.mitre.org) : « runc through 1.0-rc6, as used in Docker before 18.09.2… allows attackers to overwrite the host runc binary (and consequently obtain host root access) ».
- gVisor docs : noyau applicatif par bac à sable, interception des appels système ; « reduced application compatibility and higher per-system call overhead ».
- Noms de capacités montrés (CAP_SYS_ADMIN, CAP_SYS_MODULE, CAP_NET_ADMIN, CAP_SYS_PTRACE, CAP_SYS_RAWIO) : capacités Linux réelles (man capabilities), données en exemple.

## Liens
- https://code.claude.com/docs/en/sandboxing
- https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html
- https://www.cve.org/CVERecord?id=CVE-2019-5736
- https://gvisor.dev/docs/
- https://docs.docker.com/engine/security/

## Visuels
- Logos Docker, Linux, Anthropic, OWASP : simple-icons.
- Terminal « whoami → root », dépôt piégé : illustrations fictives.
