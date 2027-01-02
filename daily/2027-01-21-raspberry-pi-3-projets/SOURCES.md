# Sources — Raspberry Pi : 3 projets utiles (vidéo intemporelle, date de ressource 21/01/2027)

## Pourquoi ce sujet
- Vidéo intemporelle fabriquée d'avance. La vidéo de la file `queue/09-raspberry-pi` (déjà publiée) présentait Pi-hole, Home Assistant et Jellyfin : ici, 3 AUTRES projets (PiAware, timelapse, MagicMirror²).

## Faits vérifiés (pages officielles, lues le 02/01/2027)
- PiAware : « FlightAware has created an open source software solution called PiAware » ; « PiAware uses low-power hardware like a Raspberry Pi » « and an antenna to receive signals from aircraft » ; « The receiver also sends the data to FlightAware » ; SkyAware « allows users to view aircraft positions on a local network » ; « Receive a complimentary FlightAware Enterprise Account ». https://www.flightaware.com/adsb/piaware/
- Matériel : « Raspberry Pi 3 / 4 / Zero W Series », « USB SDR ADS-B Receiver (FlightAware Pro Stick or Pro Stick Plus recommended) », « 1090 MHz Antenna » ; « A free Enterprise Account ». https://www.flightaware.com/adsb/piaware/build
- Timelapse : « To use the built-in time lapse mode of rpicam-still, use the timelapse option » (intervalle en millisecondes) ; exemple `rpicam-still --timeout 30000 --timelapse 2000 -o timelapse/image%04d.jpg` = « time lapse over 30 seconds, recording a photo every two seconds », fichiers image0000.jpg à image0013.jpg ; il faut « A Raspberry Pi board with a camera connector » et « A Raspberry Pi camera ». https://www.raspberrypi.com/documentation/computers/camera_software.html
- MagicMirror² : « an open source modular smart mirror platform » ; « MagicMirror² is developed to run on a Raspberry Pi » ; « A MagicMirror is a regular display placed behind a two-way mirror » ; modules par défaut Clock, Calendar, Weather, Newsfeed… ; « The Raspberry Pi 0/1 is currently not supported » ; « Using a Lite Version of Raspberry Pi OS will not work ». https://magicmirror.builders/ · https://docs.magicmirror.builders/getting-started/requirements.html
- Raspberry Pi Imager : « the quick and easy way to install Raspberry Pi OS and other operating systems to a microSD card ». https://www.raspberrypi.com/software/

## Limite honnête
- Matériel en plus pour chaque projet ; vérifier les modèles compatibles (MagicMirror² : pas de Pi Zéro / Pi 1).

## Illustrations
- Carte avec avions, heure « 08:30 » du miroir, vignettes de photos : illustrations. Logos Raspberry Pi et FlightAware : simple-icons.
