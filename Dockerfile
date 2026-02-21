FROM php:8.4-apache

RUN docker-php-ext-install pdo pdo_mysql

# Enable rewrite module
RUN a2enmod rewrite

# Allow .htaccess override
RUN sed -i 's/AllowOverride None/AllowOverride All/g' /etc/apache2/apache2.conf

COPY . /var/www/html/

RUN chown -R www-data:www-data /var/www/html
