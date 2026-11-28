FROM node:lts AS setup
RUN npm install --global corepack && corepack enable
WORKDIR /usr/dev
COPY . .
RUN yarn install

FROM setup AS analyze
RUN yarn lint

FROM setup AS test
# RUN wget -q -O - https://dl-ssl.google.com/linux/linux_signing_key.pub | apt-key add - && \
#    echo "deb http://dl.google.com/linux/chrome/deb/ stable main" >> /etc/apt/sources.list.d/google.list  && \
#    apt-get update && apt-get -y install google-chrome-stable

RUN apt-get update && apt-get install gnupg wget -y && \
    wget --quiet --output-document=- https://dl-ssl.google.com/linux/linux_signing_key.pub | gpg --dearmor > /etc/apt/trusted.gpg.d/google-archive.gpg && \
    sh -c 'echo "deb [arch=amd64] http://dl.google.com/linux/chrome/deb/ stable main" >> /etc/apt/sources.list.d/google.list' && \
    apt-get update && \
    apt-get install google-chrome-stable -y
RUN yarn test

FROM setup AS check
RUN yarn check

FROM setup AS build
RUN yarn build

FROM build AS release
USER root
RUN git config --global credential.helper store && \
    git config --global user.name "Circle CI" && \
    git config --global user.email "circle-ci@zthunworks.com" && \
    git remote set-url origin https://github.com/zthun/cirque && \
    git remote -v && \
    git checkout latest
RUN --mount=type=secret,id=GIT_CREDENTIALS,dst=/root/.git-credentials npx lerna version --conventional-commits --yes --no-push -m "build: version [skip ci]" && \
    yarn install && \
    git add . && \
    git commit --allow-empty -m "build: update yarn lockfile [skip ci]" && \
    git push && \
    git push --tags
RUN --mount=type=secret,id=NPM_ID_TOKEN,env=NPM_ID_TOKEN,required=true \
    CIRCLECI=true npx lerna publish from-package --yes
