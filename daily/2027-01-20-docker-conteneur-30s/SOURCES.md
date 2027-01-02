# Sources — Docker en 30 s : un conteneur expliqué (vidéo intemporelle, date de ressource 20/01/2027)

## Pourquoi ce sujet
- Vidéo intemporelle fabriquée d'avance. La vidéo de la file `queue/12-docker` (déjà publiée) expliquait Dockerfile / build / run / image vs conteneur ; ici : conteneur = processus isolé, exemple concret `docker run -p 8080:80 nginx`, et la persistance des données.

## Faits vérifiés (documentation officielle Docker, lue le 02/01/2027)
- « A container is an ordinary process on your computer […] that runs in isolation » ; « It can't see your files, and your other projects can't see its files. » ; « every container on a machine shares that machine's kernel » ; « a VM's isolation is stronger ». https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/
- Image : « a package of everything a container needs to start: the operating system files, the language runtime, the app's dependencies and code, and settings such as which command to run » ; « Images are immutable. » (même page, section « What an image is »)
- docker run : « Create and run a new container from an image » ; par défaut « Pull the image if it was not found in the image cache » ; -d « Run container in background ». https://docs.docker.com/reference/cli/docker/container/run/
- Ports : « docker run -p 8080:80 […] creates a mapping between port 8080 on any address on the Docker host, and the container's port 80. » https://docs.docker.com/engine/network/port-publishing/
- Données : « A container's files disappear when you remove it. » ; « A volume also outlives every container that used it ». https://docs.docker.com/get-started/docker-concepts/running-containers/persisting-container-data/
- docker ps « only shows running containers by default » ; docker stop « Stop one or more running containers ». https://docs.docker.com/reference/cli/docker/container/ls/ · https://docs.docker.com/reference/cli/docker/container/stop/
- nginx : exemples `-p 8080:80` et « Then you can hit http://localhost:8080 » sur https://hub.docker.com/_/nginx (page d'accueil « Welcome to nginx! »).

## Limite honnête
- Supprimer le conteneur supprime ses fichiers → volume. (Isolation plus faible qu'une VM : dans la ressource.)

## Illustrations
- Sortie du terminal (« Unable to find image 'nginx:latest' locally », « latest: Pulling from library/nginx ») : reconstitution de la sortie habituelle de docker run, pas une capture. Processus « navigateur »/« musique » : illustration.
- Logos Docker et nginx : simple-icons.
